import { useState } from 'react';
import { updateLead, addNote, deleteNote, deleteLead } from '../api/api';
import LeadModal from './LeadModal';

export default function LeadDetail({ lead, onClose, onUpdate, onDelete }) {
  const [noteText, setNoteText] = useState('');
  const [editing, setEditing] = useState(false);
  const statusColors = { new: '#3182ce', contacted: '#d69e2e', converted: '#38a169', lost: '#e53e3e' };

  const handleStatusChange = async (status) => {
    const updated = await updateLead(lead.id, { ...lead, status, tags: (lead.tags||[]).join(',') });
    onUpdate(updated.data);
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    const res = await updateLead(lead.id, { ...lead, tags: (lead.tags||[]).join(',') });
    await addNote(lead.id, noteText);
    const fresh = await import('../api/api').then(m => m.getLeads());
    setNoteText('');
    const updatedLead = fresh.data.find(l => l.id === lead.id);
    if (updatedLead) onUpdate(updatedLead);
  };

  const handleDeleteNote = async (noteId) => {
    await deleteNote(lead.id, noteId);
    const fresh = await import('../api/api').then(m => m.getLeads());
    const updatedLead = fresh.data.find(l => l.id === lead.id);
    if (updatedLead) onUpdate(updatedLead);
  };

  const handleDelete = async () => {
    if (!window.confirm('Supprimer ce lead ?')) return;
    await deleteLead(lead.id);
    onDelete(lead.id);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.panel}>
        <div style={styles.header}>
          <span style={styles.headerTitle}>Détails du Lead</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={styles.editBtn} onClick={() => setEditing(true)}>Modifier</button>
            <button style={styles.deleteBtn} onClick={handleDelete}>Supprimer</button>
            <button style={styles.closeBtn} onClick={onClose}>✕</button>
          </div>
        </div>

        <div style={styles.body}>
          <div style={styles.leadInfo}>
            <div style={{ ...styles.avatar, background: statusColors[lead.status] }}>
              {lead.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p style={styles.leadName}>{lead.name}</p>
              <p style={styles.leadCompany}>{lead.company}</p>
            </div>
            <span style={{ ...styles.badge, color: statusColors[lead.status] }}>{lead.status}</span>
          </div>

          <div style={styles.infoGrid}>
            {[['Email', lead.email], ['Téléphone', lead.phone||'—'], ['Source', lead.source], ['Assigné', lead.assigned_to||'—'], ['Valeur', lead.value ? `$${Number(lead.value).toLocaleString()}` : '—'], ['Créé le', new Date(lead.created_at).toLocaleDateString()]].map(([k, v]) => (
              <div key={k}>
                <p style={styles.infoLabel}>{k}</p>
                <p style={styles.infoValue}>{v}</p>
              </div>
            ))}
          </div>

          {(lead.tags||[]).length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1rem' }}>
              {lead.tags.map(t => <span key={t} style={styles.tag}>{t}</span>)}
            </div>
          )}

          <div style={styles.statusSection}>
            <p style={styles.sectionTitle}>Changer le statut</p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['new','contacted','converted','lost'].map(s => (
                <button key={s} style={{ ...styles.statusBtn, ...(lead.status===s ? { borderColor: '#185FA5', color: '#185FA5' } : {}) }} onClick={() => handleStatusChange(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div>
            <p style={styles.sectionTitle}>Notes & Suivis ({(lead.notes||[]).length})</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
              {(lead.notes||[]).length === 0 && <p style={{ fontSize: 13, color: '#aaa', fontStyle: 'italic' }}>Aucune note.</p>}
              {(lead.notes||[]).map(n => (
                <div key={n.id} style={styles.note}>
                  <p style={{ fontSize: 13, marginBottom: 4 }}>{n.text}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 11, color: '#aaa' }}>{n.author} · {new Date(n.created_at).toLocaleDateString()}</span>
                    <button style={styles.deleteNoteBtn} onClick={() => handleDeleteNote(n.id)}>×</button>
                  </div>
                </div>
              ))}
            </div>
            <textarea style={styles.textarea} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Ajouter une note..." rows={3} />
            <button style={styles.addNoteBtn} onClick={handleAddNote}>Ajouter la note</button>
          </div>
        </div>
        {editing && <LeadModal lead={{ ...lead, tags: (lead.tags||[]).join(',') }} onSave={async (data) => { const res = await updateLead(lead.id, data); onUpdate(res.data); setEditing(false); }} onClose={() => setEditing(false)} />}
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', display: 'flex', justifyContent: 'flex-end', zIndex: 999 },
  panel: { background: '#fff', width: '100%', maxWidth: 420, height: '100vh', overflow: 'auto', borderLeft: '1px solid #eee', display: 'flex', flexDirection: 'column' },
  header: { padding: '1rem 1.25rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: '#fff' },
  headerTitle: { fontSize: 14, fontWeight: 600 },
  editBtn: { padding: '4px 10px', border: '1px solid #ddd', borderRadius: 6, cursor: 'pointer', fontSize: 12, background: '#fff' },
  deleteBtn: { padding: '4px 10px', border: '1px solid #fed7d7', borderRadius: 6, cursor: 'pointer', fontSize: 12, background: '#fff5f5', color: '#e53e3e' },
  closeBtn: { padding: '4px 10px', border: '1px solid #ddd', borderRadius: 6, cursor: 'pointer', fontSize: 12, background: '#fff' },
  body: { padding: '1.25rem', flex: 1 },
  leadInfo: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' },
  avatar: { width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#fff', flexShrink: 0 },
  leadName: { fontWeight: 600, fontSize: 16 },
  leadCompany: { fontSize: 13, color: '#888' },
  badge: { padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: '#f0f4ff', marginLeft: 'auto' },
  infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, background: '#f8f9fa', borderRadius: 8, padding: '0.875rem', marginBottom: '1rem' },
  infoLabel: { fontSize: 11, color: '#aaa', marginBottom: 2 },
  infoValue: { fontSize: 13 },
  tag: { padding: '2px 8px', borderRadius: 4, fontSize: 11, background: '#f0f0f0', color: '#555' },
  statusSection: { marginBottom: '1.25rem' },
  sectionTitle: { fontSize: 12, color: '#888', marginBottom: 8, fontWeight: 600 },
  statusBtn: { padding: '4px 12px', border: '1px solid #ddd', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 12 },
  note: { background: '#f8f9fa', borderRadius: 8, padding: '0.75rem', borderLeft: '3px solid #185FA5' },
  deleteNoteBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#e53e3e', fontSize: 16 },
  textarea: { width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6, fontSize: 13, marginBottom: 8, resize: 'vertical' },
  addNoteBtn: { width: '100%', padding: '8px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }
};