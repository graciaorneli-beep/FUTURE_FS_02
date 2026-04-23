import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StatCards from './components/StatCards';
import LeadTable from './components/LeadTable';
import LeadDetail from './components/LeadDetail';
import LeadModal from './components/LeadModal';
import Analytics from './components/Analytics';
import { getLeads, createLead } from './api/api';

export default function App() {
  const [leads, setLeads] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState('leads');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => { fetchLeads(); }, []);

  useEffect(() => {
    let result = leads;
    if (statusFilter !== 'all') result = result.filter(l => l.status === statusFilter);
    if (search) result = result.filter(l =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      (l.company||'').toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [leads, search, statusFilter]);

  const fetchLeads = async () => {
    try {
      const res = await getLeads();
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (data) => {
    await createLead(data);
    setShowModal(false);
    fetchLeads();
  };

  const handleUpdate = (updatedLead) => {
    setLeads(prev => prev.map(l => l.id === updatedLead.id ? updatedLead : l));
    setSelected(updatedLead);
  };

  const handleDelete = (id) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Navbar page={page} setPage={setPage} />
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '1.5rem' }}>
        <StatCards leads={leads} />

        {page === 'leads' && (
          <>
            <div style={{ display: 'flex', gap: 8, marginBottom: '1rem', flexWrap: 'wrap' }}>
              <input
                style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6, fontSize: 13, width: 220 }}
                placeholder="Rechercher..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <select
                style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 6, fontSize: 13 }}
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="all">Tous les statuts</option>
                {['new','contacted','converted','lost'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <LeadTable leads={filtered} onSelect={setSelected} onAdd={() => setShowModal(true)} />
          </>
        )}

        {page === 'analytics' && <Analytics leads={leads} />}
      </main>

      {selected && (
        <LeadDetail
          lead={selected}
          onClose={() => setSelected(null)}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}

      {showModal && (
        <LeadModal onSave={handleCreate} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}