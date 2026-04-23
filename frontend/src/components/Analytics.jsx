export default function Analytics({ leads }) {
  const statuses = ['new', 'contacted', 'converted', 'lost'];
  const sources = [...new Set(leads.map(l => l.source))];
  const colors = { new: '#3182ce', contacted: '#d69e2e', converted: '#38a169', lost: '#e53e3e' };
  const srcColors = ['#185FA5', '#38a169', '#6b46c1', '#d69e2e', '#0f6e56', '#e53e3e'];

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: '1.5rem' }}>Analytiques</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Leads par statut</h3>
          {statuses.map(s => {
            const count = leads.filter(l => l.status === s).length;
            const pct = leads.length ? Math.round(count / leads.length * 100) : 0;
            return (
              <div key={s} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, textTransform: 'capitalize' }}>{s}</span>
                  <span style={{ fontSize: 12, color: '#888' }}>{count} ({pct}%)</span>
                </div>
                <div style={styles.barBg}>
                  <div style={{ ...styles.bar, width: `${pct}%`, background: colors[s] }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Leads par source</h3>
          {sources.map((s, i) => {
            const count = leads.filter(l => l.source === s).length;
            const pct = leads.length ? Math.round(count / leads.length * 100) : 0;
            return (
              <div key={s} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12 }}>{s}</span>
                  <span style={{ fontSize: 12, color: '#888' }}>{count} ({pct}%)</span>
                </div>
                <div style={styles.barBg}>
                  <div style={{ ...styles.bar, width: `${pct}%`, background: srcColors[i % srcColors.length] }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Résumé financier</h3>
          {[
            ['Revenus gagnés', leads.filter(l => l.status === 'converted').reduce((s, l) => s + Number(l.value), 0), '#38a169'],
            ['Pipeline actif', leads.filter(l => ['new','contacted'].includes(l.status)).reduce((s, l) => s + Number(l.value), 0), '#185FA5'],
            ['Perdus', leads.filter(l => l.status === 'lost').reduce((s, l) => s + Number(l.value), 0), '#e53e3e'],
            ['Total', leads.reduce((s, l) => s + Number(l.value), 0), '#333'],
          ].map(([label, val, color]) => (
            <div key={label} style={styles.finRow}>
              <span style={{ fontSize: 13, color: '#888' }}>{label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color }}>${val.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' },
  card: { background: '#fff', border: '1px solid #eee', borderRadius: 10, padding: '1.25rem' },
  cardTitle: { fontSize: 14, fontWeight: 600, marginBottom: '1rem', color: '#333' },
  barBg: { height: 6, background: '#f0f0f0', borderRadius: 3, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 3, transition: 'width .4s' },
  finRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }
};