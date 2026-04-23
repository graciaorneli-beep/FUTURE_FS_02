import { useState } from 'react';

export default function LeadModal({ lead, onSave, onClose }) {
  const [form, setForm] = useState(lead || { name: '', email: '', phone: '', company: '', source: 'Website', status: 'new', value: '', assigned_to: '', tags: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name || !form.email) return alert('Nom et email requis !');
    const tags = typeof form.tags === 'string' ? form.tags : (form.tags || []).join(',');
    onSave({ ...form, tags });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>{lead ? 'Modifier le Lead' : 'Nouveau Lead'}</h3>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={styles.body}>
          <div style={styles.grid}>
            {[['name','Nom *','text','Amara Diallo'],['email','Email *','email','amara@ex.com'],['phone','Téléphone','text','+228 90 00 00'],['company','Entreprise','text','Acme Corp'],['value','Valeur ($)','number','1500'],['assigned_to','Assigné à','text','Alice']].map(([key,label,type,placeholder]) => (
              <div key={key}>
                <label style={styles.label}>{label}</label>
                <input style={styles.input} type={type} placeholder={placeholder} value={form[key]||''} onChange={e => set(key, e.target.value)} />
              </div>
            ))}
            <div>
              <label style={styles.label}>Source</label>
              <select style={styles.input} value={form.source} onChange={e => set('source', e.target.value)}>
                {['Website','Referral','LinkedIn','Cold Email','Event','Other'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={styles.label}>Statut</label>
              <select style={styles.input} value={form.status} onChange={e => set('status', e.target.value)}>
                {['new','contacted','converted','lost'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <label style={styles.label}>Tags (séparés par virgule)</label>
            <input style={styles.input} value={typeof form.tags === 'string' ? form.tags : (form.tags||[]).join(',')} onChange={e => set('tags', e.target.value)} placeholder="enterprise, priority" />
          </div>
          <div style={styles.footer}>
            <button style={styles.cancelBtn} onClick={onClose}>Annuler</button>
            <button style={styles.saveBtn} onClick={handleSave}>Sauvegarder</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 },
  modal: { background: '#fff', borderRadius: 12, width: '100%', maxWidth: 520, maxHeight: '90vh', overflow: 'auto' },
  header: { padding: '1.25rem 1.5rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 600 },
  closeBtn: { background: 'none', border: '1px solid #eee', borderRadius: 6, cursor: 'pointer', padding: '4px 10px' },
  body: { padding: '1.25rem 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  label: { fontSize: 12, color: '#888', display: 'block', marginBottom: 4 },
  input: { padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6, fontSize: 13, width: '100%' },
  footer: { display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 },
  cancelBtn: { padding: '8px 16px', border: '1px solid #ddd', borderRadius: 6, background: '#fff', cursor: 'pointer' },
  saveBtn: { padding: '8px 16px', border: 'none', borderRadius: 6, background: '#185FA5', color: '#fff', cursor: 'pointer', fontWeight: 600 }
};