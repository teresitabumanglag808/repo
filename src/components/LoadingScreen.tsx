export function LoadingScreen() {
  return (
    <div style={styles.container}>
      <div style={styles.spinner} />
      <h2 style={styles.title}>Loading PumpRadar</h2>
      <p style={styles.text}>Connecting to Pump.fun APIs...</p>
      <div style={styles.dots}>
        <div style={{ ...styles.dot, animationDelay: '0s' }} />
        <div style={{ ...styles.dot, animationDelay: '0.2s' }} />
        <div style={{ ...styles.dot, animationDelay: '0.4s' }} />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '70vh',
    gap: 16,
  },
  spinner: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    border: '3px solid var(--border)',
    borderTopColor: '#00ff88',
    animation: 'spin 0.8s linear infinite',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  text: {
    fontSize: 14,
    color: 'var(--text-muted)',
  },
  dots: {
    display: 'flex',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#00ff88',
    animation: 'float 1.2s ease-in-out infinite',
  },
};
