export default function Navbar({ page, setPage }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.logo}>⬡ LeadFlow CRM</span>
        <div style={styles.links}>
          <button style={{...styles.link, ...(page==='leads'?styles.active:{})}} onClick={() => setPage('leads')}>Leads</button>
          <button style={{...styles.link, ...(page==='analytics'?styles.active:{})}} onClick={() => setPage('analytics')}>Analytiques</button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: { background: '#fff', borderBottom: '1px solid #eee', padding: '0 1.5rem', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 },
  left: { display: 'flex', alignItems: 'center', gap: '1.5rem' },
  logo: { fontWeight: 700, fontSize: 16, color: '#185FA5' },
  links: { display: 'flex', gap: 4 },
  link: { padding: '6px 14px', borderRadius: 6, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 13, color: '#555' },
  active: { background: '#f0f4ff', color: '#185FA5', fontWeight: 600 },
};