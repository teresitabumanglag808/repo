/**
 * PumpScope — Live Pump.fun Token Tracker
 *
 * API Sources:
 * 1. Pump.fun Frontend API v3: https://frontend-api-v3.pump.fun/
 * 2. PumpFunAPI (free, no auth): https://api.pumpfunapi.org/
 * 3. Advanced Analytics API: https://advanced-api-v2.pump.fun/
 *
 * Pump.fun client API (reverse-engineered): https://client-api-2-74b1891ee9f9.herokuapp.com/
 */

(function () {
    'use strict';

    // ── Config ──────────────────────────────────────────
    const PUMP_CLIENT_API = 'https://client-api-2-74b1891ee9f9.herokuapp.com';
    const PUMP_FRONTEND_API = 'https://frontend-api-v3.pump.fun';
    const PUMPFUN_FREE_API = 'https://api.pumpfunapi.org';

    const ITEMS_PER_PAGE = 24;
    const AUTO_REFRESH_INTERVAL = 30_000;

    // ── State ───────────────────────────────────────────
    let allTokens = [];
    let displayedTokens = [];
    let currentTab = 'new';
    let currentSort = 'newest';
    let searchQuery = '';
    let visibleCount = ITEMS_PER_PAGE;
    let refreshTimer = null;
    let isLoading = false;

    // ── DOM refs ────────────────────────────────────────
    const $grid = document.getElementById('tokensGrid');
    const $loading = document.getElementById('loadingState');
    const $tokenCount = document.getElementById('tokenCount');
    const $searchInput = document.getElementById('searchInput');
    const $refreshBtn = document.getElementById('refreshBtn');
    const $loadMoreBtn = document.getElementById('loadMoreBtn');
    const $loadMoreWrapper = document.getElementById('loadMoreWrapper');
    const $sectionTitle = document.getElementById('section-title');
    const $lastUpdate = document.getElementById('lastUpdate');
    const $totalTokens = document.getElementById('totalTokens');

    // ── Helpers ─────────────────────────────────────────
    function formatNumber(n) {
        if (n == null || isNaN(n)) return '—';
        if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
        if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
        if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
        return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
    }

    function formatUSD(n) {
        if (n == null || isNaN(n)) return '—';
        if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
        if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
        if (n < 0.01) return '$' + n.toFixed(6);
        return '$' + n.toFixed(2);
    }

    function formatSOL(n) {
        if (n == null || isNaN(n)) return '—';
        return n.toFixed(2) + ' SOL';
    }

    function timeAgo(ts) {
        if (!ts) return '—';
        const d = typeof ts === 'number' ? ts : new Date(ts).getTime();
        const diff = Date.now() - d;
        if (diff < 0) return 'just now';
        const secs = Math.floor(diff / 1000);
        if (secs < 60) return secs + 's ago';
        const mins = Math.floor(secs / 60);
        if (mins < 60) return mins + 'm ago';
        const hrs = Math.floor(mins / 60);
        if (hrs < 24) return hrs + 'h ago';
        const days = Math.floor(hrs / 24);
        return days + 'd ago';
    }

    function truncAddr(addr) {
        if (!addr) return '';
        return addr.slice(0, 6) + '...' + addr.slice(-4);
    }

    function getTokenEmoji(name) {
        const n = (name || '').toLowerCase();
        if (n.includes('dog') || n.includes('doge') || n.includes('shib') || n.includes('pup') || n.includes('woof')) return '🐕';
        if (n.includes('cat') || n.includes('kit') || n.includes('meow') || n.includes('nyan')) return '🐱';
        if (n.includes('moon') || n.includes('luna')) return '🌙';
        if (n.includes('sun') || n.includes('sol')) return '☀️';
        if (n.includes('pepe') || n.includes('frog') || n.includes('kek')) return '🐸';
        if (n.includes('rock') || n.includes('gem') || n.includes('diamond')) return '💎';
        if (n.includes('fire') || n.includes('burn') || n.includes('hot')) return '🔥';
        if (n.includes('ape') || n.includes('monkey') || n.includes('gorilla')) return '🦍';
        if (n.includes('trump') || n.includes('maga') || n.includes('patriot')) return '🇺🇸';
        if (n.includes('elon') || n.includes('tesla') || n.includes('mars')) return '🚀';
        if (n.includes('ai') || n.includes('gpt') || n.includes('bot')) return '🤖';
        if (n.includes('bear')) return '🐻';
        if (n.includes('bull')) return '🐂';
        if (n.includes('whale')) return '🐋';
        if (n.includes('dragon')) return '🐉';
        if (n.includes('baby')) return '👶';
        const emojis = ['🟢', '🔵', '🟣', '🟡', '🔴', '⚪'];
        let hash = 0;
        for (let i = 0; i < (name || '').length; i++) hash = ((hash << 5) - hash + (name || '').charCodeAt(i)) | 0;
        return emojis[Math.abs(hash) % emojis.length];
    }

    // ── Data fetching ───────────────────────────────────
    async function fetchWithTimeout(url, options = {}, timeout = 8000) {
        const ctrl = new AbortController();
        const id = setTimeout(() => ctrl.abort(), timeout);
        try {
            const res = await fetch(url, { ...options, signal: ctrl.signal });
            clearTimeout(id);
            return res;
        } catch (e) {
            clearTimeout(id);
            throw e;
        }
    }

    async function fetchPumpFunCoins() {
        try {
            const res = await fetchWithTimeout(
                `${PUMP_CLIENT_API}/coins?offset=0&limit=50&sort=created_timestamp&order=DESC&includeNsfw=false`,
                {
                    headers: {
                        'Accept': 'application/json',
                    }
                },
                10000
            );
            if (!res.ok) throw new Error(`Status ${res.status}`);
            const data = await res.json();
            updateApiStatus('pumpfun', true);
            return (Array.isArray(data) ? data : []).map(normalizePumpFunToken);
        } catch (e) {
            console.warn('Pump.fun client API error:', e.message);
            updateApiStatus('pumpfun', false);
            return [];
        }
    }

    async function fetchPumpFunApiTokens() {
        try {
            const res = await fetchWithTimeout(
                `${PUMPFUN_FREE_API}/pumpfun/new/tokens`,
                { headers: { 'Accept': 'application/json' } },
                10000
            );
            if (!res.ok) throw new Error(`Status ${res.status}`);
            const data = await res.json();
            updateApiStatus('pumpfunapi', true);
            const tokens = Array.isArray(data) ? data : (data.tokens || data.data || []);
            return tokens.map(normalizeFreeApiToken);
        } catch (e) {
            console.warn('PumpFunAPI error:', e.message);
            updateApiStatus('pumpfunapi', false);
            return [];
        }
    }

    async function fetchFrontendApiCoins() {
        try {
            const res = await fetchWithTimeout(
                `${PUMP_FRONTEND_API}/coins/for-you?offset=0&limit=50&includeNsfw=false`,
                {
                    headers: {
                        'Accept': 'application/json',
                        'Origin': 'https://pump.fun',
                        'Referer': 'https://pump.fun/',
                    }
                },
                10000
            );
            if (!res.ok) throw new Error(`Status ${res.status}`);
            const data = await res.json();
            updateApiStatus('analytics', true);
            return (Array.isArray(data) ? data : []).map(normalizePumpFunToken);
        } catch (e) {
            console.warn('Frontend API v3 error:', e.message);
            updateApiStatus('analytics', false);
            return [];
        }
    }

    function normalizePumpFunToken(t) {
        const created = t.created_timestamp
            ? t.created_timestamp
            : t.created_at
                ? new Date(t.created_at).getTime()
                : Date.now();
        const mcap = t.usd_market_cap || t.market_cap || 0;
        const bondingPct = t.bonding_curve_progress != null
            ? t.bonding_curve_progress
            : t.complete ? 100 : 0;

        return {
            mint: t.mint || t.address || t.token_address || '',
            name: t.name || 'Unknown',
            symbol: t.symbol || '???',
            description: t.description || '',
            imageUri: t.image_uri || t.uri || t.logo || '',
            createdAt: created,
            marketCap: mcap,
            price: t.price || 0,
            virtualSolReserves: t.virtual_sol_reserves ? t.virtual_sol_reserves / 1e9 : 0,
            virtualTokenReserves: t.virtual_token_reserves ? t.virtual_token_reserves / 1e6 : 0,
            replyCount: t.reply_count || 0,
            bondingProgress: bondingPct,
            isComplete: t.complete || bondingPct >= 100,
            raydiumPool: t.raydium_pool || null,
            kingOfTheHill: t.king_of_the_hill_timestamp != null,
            website: t.website || '',
            twitter: t.twitter || '',
            telegram: t.telegram || '',
            creator: t.creator || '',
            source: 'pumpfun',
        };
    }

    function normalizeFreeApiToken(t) {
        return {
            mint: t.mint || t.token_address || t.address || '',
            name: t.name || t.token_name || 'Unknown',
            symbol: t.symbol || t.token_symbol || '???',
            description: t.description || '',
            imageUri: t.image || t.image_uri || t.logo || '',
            createdAt: t.timestamp ? new Date(t.timestamp).getTime()
                : t.created_at ? new Date(t.created_at).getTime()
                    : Date.now(),
            marketCap: t.market_cap || t.usd_market_cap || 0,
            price: t.price || 0,
            virtualSolReserves: 0,
            virtualTokenReserves: 0,
            replyCount: t.reply_count || 0,
            bondingProgress: t.bonding_curve_progress || 0,
            isComplete: t.graduated || t.complete || false,
            raydiumPool: null,
            kingOfTheHill: false,
            website: '',
            twitter: '',
            telegram: '',
            creator: t.developer || t.creator || '',
            source: 'pumpfunapi',
        };
    }

    function deduplicateTokens(tokens) {
        const seen = new Map();
        for (const t of tokens) {
            if (!t.mint) continue;
            const existing = seen.get(t.mint);
            if (!existing || (t.marketCap > existing.marketCap)) {
                seen.set(t.mint, t);
            }
        }
        return Array.from(seen.values());
    }

    async function loadAllTokens() {
        if (isLoading) return;
        isLoading = true;
        showLoading();
        $refreshBtn.classList.add('spinning');

        const results = await Promise.allSettled([
            fetchPumpFunCoins(),
            fetchPumpFunApiTokens(),
            fetchFrontendApiCoins(),
        ]);

        const combined = [];
        for (const r of results) {
            if (r.status === 'fulfilled') combined.push(...r.value);
        }

        allTokens = deduplicateTokens(combined);

        if (allTokens.length === 0) {
            allTokens = generateDemoTokens();
        }

        isLoading = false;
        $refreshBtn.classList.remove('spinning');
        visibleCount = ITEMS_PER_PAGE;

        updateStats();
        applyFilters();
        updateLastUpdate();
    }

    // Generate demo tokens for visual showcase when APIs are unreachable
    function generateDemoTokens() {
        const names = [
            ['PumpDog', 'PDOG', 'The ultimate pump dog on Solana. Community-driven meme token.'],
            ['SolCat', 'SCAT', 'Meow your way to the moon with SolCat. Deflationary cat token.'],
            ['MoonPepe', 'MPEPE', 'Pepe goes to the moon. The rarest Pepe on Pump.fun.'],
            ['DiamondHands', 'DHAND', 'For the true diamond hands. Hold and prosper.'],
            ['BabyWhale', 'BWHAL', 'A baby whale growing into a mega whale on the Solana ocean.'],
            ['FireBull', 'FBULL', 'The most bullish token ever. On fire since day one.'],
            ['AI Agent', 'AIAGT', 'The first AI-powered autonomous trading agent token.'],
            ['DragonSOL', 'DSOL', 'Unleash the dragon of DeFi. Solana native yield beast.'],
            ['RocketApe', 'RAPE', 'Apes together strong. Rocketing to new ATH every hour.'],
            ['NeonFrog', 'NFROG', 'Neon frogs in the cyberpunk city of Solana DeFi.'],
            ['GigaChad', 'GIGA', 'Be the GigaChad of crypto. Sigma energy only.'],
            ['PixelPup', 'PPUP', 'Pixel art puppy collectible meets DeFi token.'],
            ['CosmicCat', 'CCAT', 'A cosmic cat traveling through the Solana galaxy.'],
            ['TurboShib', 'TSHIB', 'Turbocharged Shiba Inu competitor on Pump.fun.'],
            ['SolWizard', 'SWIZ', 'Magic yields and wizardry on the Solana blockchain.'],
            ['ChadElonMars', 'CEM', 'Elon sends Chad to Mars. First interplanetary meme token.'],
            ['BearSlayer', 'BSLAY', 'Slaying bears since 2024. Anti-bear sentiment token.'],
            ['WhaleWatch', 'WHALE', 'Track the whales, ride the waves. Whale intelligence on-chain.'],
            ['MemeKing', 'MKING', 'The king of all memes. Ruling Pump.fun with iron fist.'],
            ['LunaRise', 'LRISE', 'When the moon rises, so does your portfolio.'],
            ['TrumpGold', 'TGOLD', 'Make crypto great again. The most patriotic token.'],
            ['ShibArmy', 'SARMY', 'The army of Shib on Solana. United we pump.'],
            ['DogeMoon', 'DMOON', 'Doge + Moon = inevitable moon mission.'],
            ['PepeLord', 'PLORD', 'The lord of all Pepes. Bow before the green frog.'],
        ];

        const now = Date.now();
        return names.map((entry, i) => ({
            mint: 'Demo' + Math.random().toString(36).slice(2, 10) + i.toString(16),
            name: entry[0],
            symbol: entry[1],
            description: entry[2],
            imageUri: '',
            createdAt: now - i * 120_000 - Math.random() * 60_000,
            marketCap: Math.random() * 80_000 + 500,
            price: Math.random() * 0.001,
            virtualSolReserves: Math.random() * 30 + 1,
            virtualTokenReserves: Math.random() * 1e9,
            replyCount: Math.floor(Math.random() * 200),
            bondingProgress: Math.random() * 100,
            isComplete: Math.random() > 0.85,
            raydiumPool: Math.random() > 0.9 ? 'pool_address' : null,
            kingOfTheHill: Math.random() > 0.9,
            website: '',
            twitter: '',
            telegram: '',
            creator: 'Demo' + Math.random().toString(36).slice(2, 10),
            source: 'demo',
        }));
    }

    // ── Filtering & sorting ─────────────────────────────
    function applyFilters() {
        let tokens = [...allTokens];

        if (currentTab === 'new') {
            tokens = tokens.filter(t => !t.isComplete && t.bondingProgress < 80);
        } else if (currentTab === 'graduating') {
            tokens = tokens.filter(t => !t.isComplete && t.bondingProgress >= 80);
        } else if (currentTab === 'graduated') {
            tokens = tokens.filter(t => t.isComplete || t.raydiumPool);
        }

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            tokens = tokens.filter(t =>
                t.name.toLowerCase().includes(q) ||
                t.symbol.toLowerCase().includes(q) ||
                t.mint.toLowerCase().includes(q) ||
                (t.description && t.description.toLowerCase().includes(q))
            );
        }

        if (currentSort === 'newest') {
            tokens.sort((a, b) => b.createdAt - a.createdAt);
        } else if (currentSort === 'mcap') {
            tokens.sort((a, b) => b.marketCap - a.marketCap);
        } else if (currentSort === 'replies') {
            tokens.sort((a, b) => b.replyCount - a.replyCount);
        }

        displayedTokens = tokens;
        renderTokens();
    }

    // ── Rendering ───────────────────────────────────────
    function showLoading() {
        $grid.innerHTML = `
            <div class="loading-state">
                <div class="spinner"></div>
                <p>Fetching latest tokens from Pump.fun...</p>
            </div>`;
    }

    function renderTokens() {
        if (displayedTokens.length === 0) {
            $grid.innerHTML = `
                <div class="error-state">
                    <div class="error-icon">🔍</div>
                    <div class="error-msg">No tokens found</div>
                    <div class="error-detail">Try a different search or tab</div>
                </div>`;
            $loadMoreWrapper.style.display = 'none';
            $tokenCount.textContent = '0 tokens';
            return;
        }

        const visible = displayedTokens.slice(0, visibleCount);
        $grid.innerHTML = visible.map(renderTokenCard).join('');
        $tokenCount.textContent = `${displayedTokens.length} tokens`;

        $loadMoreWrapper.style.display =
            visibleCount < displayedTokens.length ? '' : 'none';
    }

    function renderTokenCard(token) {
        const badge = token.isComplete
            ? '<span class="token-badge-graduated">Graduated</span>'
            : token.bondingProgress >= 80
                ? '<span class="token-badge-graduating">Graduating</span>'
                : '<span class="token-badge-new">New</span>';

        const avatar = token.imageUri
            ? `<img src="${escapeHtml(token.imageUri)}" alt="" loading="lazy" onerror="this.parentNode.innerHTML='${getTokenEmoji(token.name)}'">`
            : getTokenEmoji(token.name);

        const bondingBar = !token.isComplete
            ? `<div class="bonding-progress">
                <div class="bonding-bar-bg"><div class="bonding-bar" style="width:${Math.min(token.bondingProgress, 100).toFixed(1)}%"></div></div>
                <div class="bonding-label">
                    <span class="bonding-text">Bonding Curve</span>
                    <span class="bonding-pct">${token.bondingProgress.toFixed(1)}%</span>
                </div>
               </div>`
            : '';

        const desc = token.description
            ? `<div class="token-desc">${escapeHtml(token.description)}</div>`
            : '';

        return `
        <div class="token-card" data-mint="${escapeHtml(token.mint)}">
            ${badge}
            <div class="token-card-header">
                <div class="token-avatar">${avatar}</div>
                <div class="token-info">
                    <div class="token-name">${escapeHtml(token.name)}</div>
                    <div class="token-symbol">$${escapeHtml(token.symbol)}</div>
                </div>
                <div class="token-time">${timeAgo(token.createdAt)}</div>
            </div>
            ${desc}
            ${bondingBar}
            <div class="token-metrics">
                <div class="metric">
                    <div class="metric-label">Market Cap</div>
                    <div class="metric-value green">${formatUSD(token.marketCap)}</div>
                </div>
                <div class="metric">
                    <div class="metric-label">Replies</div>
                    <div class="metric-value blue">${formatNumber(token.replyCount)}</div>
                </div>
                <div class="metric">
                    <div class="metric-label">${token.virtualSolReserves ? 'SOL Pool' : 'Price'}</div>
                    <div class="metric-value purple">${token.virtualSolReserves ? formatSOL(token.virtualSolReserves) : formatUSD(token.price)}</div>
                </div>
            </div>
            <div class="token-footer">
                <span class="token-address" title="${escapeHtml(token.mint)}">${truncAddr(token.mint)}</span>
                <div class="token-links">
                    <a href="https://pump.fun/coin/${escapeHtml(token.mint)}" target="_blank" rel="noopener" class="token-link" onclick="event.stopPropagation()">Pump.fun</a>
                    <a href="https://solscan.io/token/${escapeHtml(token.mint)}" target="_blank" rel="noopener" class="token-link" onclick="event.stopPropagation()">Solscan</a>
                </div>
            </div>
        </div>`;
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ── UI state updates ────────────────────────────────
    function updateStats() {
        const newCount = allTokens.filter(t => !t.isComplete && t.bondingProgress < 80).length;
        const graduatingCount = allTokens.filter(t => !t.isComplete && t.bondingProgress >= 80).length;
        const graduatedCount = allTokens.filter(t => t.isComplete || t.raydiumPool).length;

        document.getElementById('stat-new').textContent = formatNumber(newCount);
        document.getElementById('stat-graduating').textContent = formatNumber(graduatingCount);
        document.getElementById('stat-graduated').textContent = formatNumber(graduatedCount);
        $totalTokens.textContent = formatNumber(allTokens.length);
    }

    function updateLastUpdate() {
        const now = new Date();
        $lastUpdate.textContent = 'Last update: ' + now.toLocaleTimeString();
    }

    function updateApiStatus(apiId, isActive) {
        const el = document.getElementById(`api-status-${apiId}`);
        if (!el) return;
        el.textContent = isActive ? 'Active' : 'Error';
        el.className = isActive ? 'source-status status-active' : 'source-status status-error';
    }

    function setActiveTab(tab) {
        currentTab = tab;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.tab === tab);
        });

        const titles = { new: '🆕 New Tokens', graduating: '🔥 Graduating', graduated: '🎓 Graduated' };
        $sectionTitle.textContent = titles[tab] || 'Tokens';

        visibleCount = ITEMS_PER_PAGE;
        applyFilters();
    }

    // ── Event listeners ─────────────────────────────────
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            setActiveTab(link.dataset.tab);
        });
    });

    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSort = btn.dataset.sort;
            applyFilters();
        });
    });

    $searchInput.addEventListener('input', () => {
        searchQuery = $searchInput.value.trim();
        visibleCount = ITEMS_PER_PAGE;
        applyFilters();
    });

    $refreshBtn.addEventListener('click', () => loadAllTokens());

    $loadMoreBtn.addEventListener('click', () => {
        visibleCount += ITEMS_PER_PAGE;
        renderTokens();
    });

    $grid.addEventListener('click', (e) => {
        const card = e.target.closest('.token-card');
        if (!card || e.target.closest('a')) return;
        const mint = card.dataset.mint;
        if (mint && !mint.startsWith('Demo')) {
            window.open(`https://pump.fun/coin/${mint}`, '_blank');
        }
    });

    // ── Init ────────────────────────────────────────────
    loadAllTokens();

    refreshTimer = setInterval(() => {
        loadAllTokens();
    }, AUTO_REFRESH_INTERVAL);

    setInterval(() => {
        document.querySelectorAll('.token-time').forEach(el => {
            const card = el.closest('.token-card');
            if (!card) return;
            const mint = card.dataset.mint;
            const token = allTokens.find(t => t.mint === mint);
            if (token) el.textContent = timeAgo(token.createdAt);
        });
    }, 10_000);
})();
