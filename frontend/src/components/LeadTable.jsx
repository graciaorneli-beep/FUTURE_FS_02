export default function LeadTable({ leads, onSelect, onAdd }) {
  const statusColors = { new: '#3182ce', contacted: '#d69e2e', converted: '#38a169', lost: '#e53e3e' };
  const statusBg = { new: '#ebf8ff', contacted: '#fffff0', converted: '#f0fff4', lost: '#fff5f5' };

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Leads ({leads.length})</h2>
        <button style={styles.addBtn} onClick={onAdd}>+ Nouveau Lead</button>
      </div>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              {['Nom', 'Email', 'Entreprise', 'Source', 'Statut', 'Valeur', 'Assigné', 'Notes'].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 && (
              <tr><td colSpan={8} style={styles.empty}>Aucun lead trouvé.</td></tr>
            )}
            {leads.map(lead => (
              <tr key={lead.id} style={styles.tr} onClick={() => onSelect(lead)}
                onMouseEnter={e => e.currentTarget.style.background = '#f8f9fa'}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                <td style={styles.td}>
                  <div style={styles.nameCell}>
                    <div style={{ ...styles.avatar, background: statusColors[lead.status] }}>
                      {lead.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span style={styles.name}>{lead.name}</span>
                  </div>
                </td>
                <td style={styles.td}>{lead.email}</td>
                <td style={styles.td}>{lead.company || '—'}</td>
                <td style={styles.td}><span style={styles.tag}>{lead.source}</span></td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, color: statusColors[lead.status], background: statusBg[lead.status] }}>
                    {lead.status}
                  </span>
                </td>
                <td style={styles.td}>{lead.value ? `$${Number(lead.value).toLocaleString()}` : '—'}</td>
                <td style={styles.td}>{lead.assigned_to || '—'}</td>
                <td style={styles.td}>{lead.notes?.length > 0 ? `💬 ${lead.notes.length}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
  title: { fontSize: 18, fontWeight: 600 },
  addBtn: { padding: '8px 16px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  tableWrapper: { background: '#fff', borderRadius: 10, border: '1px solid #eee', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  thead: { borderBottom: '1px solid #eee' },
  th: { padding: '10px 14px', textAlign: 'left', fontSize: 11, color: '#888', fontWeight: 600 },
  tr: { borderBottom: '1px solid #f0f0f0', cursor: 'pointer', transition: 'background .1s' },
  td: { padding: '10px 14px' },
  nameCell: { display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0 },
  name: { fontWeight: 500 },
  badge: { padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 },
  tag: { padding: '2px 8px', borderRadius: 4, fontSize: 11, background: '#f0f0f0', color: '#555' },
  empty: { padding: '2rem', textAlign: 'center', color: '#aaa' }
};