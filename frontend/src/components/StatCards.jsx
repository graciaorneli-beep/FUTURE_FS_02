export default function StatCards({ leads }) {
  const total = leads.length;
  const newLeads = leads.filter(l => l.status === 'new').length;
  const contacted = leads.filter(l => l.status === 'contacted').length;
  const converted = leads.filter(l => l.status === 'converted').length;
  const pipeline = leads.filter(l => l.status === 'new' || l.status === 'contacted').reduce((s, l) => s + Number(l.value), 0);
  const won = leads.filter(l => l.status === 'converted').reduce((s, l) => s + Number(l.value), 0);

  const cards = [
    { label: 'Total Leads', value: total, color: '#185FA5' },
    { label: 'Nouveaux', value: newLeads, color: '#3182ce' },
    { label: 'Contactés', value: contacted, color: '#d69e2e' },
    { label: 'Convertis', value: converted, color: '#38a169' },
    { label: 'Pipeline', value: `$${pipeline.toLocaleString()}`, color: '#6b46c1' },
    { label: 'Revenus gagnés', value: `$${won.toLocaleString()}`, color: '#0f6e56' },
  ];

  return (
    <div style={styles.grid}>
      {cards.map(c => (
        <div key={c.label} style={styles.card}>
          <p style={styles.label}>{c.label}</p>
          <p style={{ ...styles.value, color: c.color }}>{c.value}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: '1.5rem' },
  card: { background: '#f8f9fa', borderRadius: 8, padding: '1rem' },
  label: { fontSize: 11, color: '#888', marginBottom: 6 },
  value: { fontSize: 24, fontWeight: 700 }
};