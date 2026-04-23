const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const { status, source, search } = req.query;
    let sql = 'SELECT * FROM leads WHERE 1=1';
    const params = [];
    if (status && status !== 'all') { sql += ' AND status = ?'; params.push(status); }
    if (source && source !== 'all') { sql += ' AND source = ?'; params.push(source); }
    if (search) {
      sql += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
      const s = `%${search}%`;
      params.push(s, s, s);
    }
    sql += ' ORDER BY created_at DESC';
    const [leads] = await db.query(sql, params);
    for (const lead of leads) {
      const [notes] = await db.query('SELECT * FROM notes WHERE lead_id = ? ORDER BY created_at ASC', [lead.id]);
      lead.notes = notes;
      lead.tags = lead.tags ? lead.tags.split(',') : [];
    }
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM leads WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Lead non trouvé' });
    const lead = rows[0];
    const [notes] = await db.query('SELECT * FROM notes WHERE lead_id = ?', [lead.id]);
    lead.notes = notes;
    lead.tags = lead.tags ? lead.tags.split(',') : [];
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone, company, source, status, value, assigned_to, tags } = req.body;
    const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');
    const [result] = await db.query(
      'INSERT INTO leads (name, email, phone, company, source, status, value, assigned_to, tags) VALUES (?,?,?,?,?,?,?,?,?)',
      [name, email, phone||null, company||null, source||'Website', status||'new', value||0, assigned_to||null, tagsStr]
    );
    const [newLead] = await db.query('SELECT * FROM leads WHERE id = ?', [result.insertId]);
    newLead[0].notes = [];
    newLead[0].tags = tagsStr ? tagsStr.split(',') : [];
    res.status(201).json(newLead[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { name, email, phone, company, source, status, value, assigned_to, tags } = req.body;
    const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');
    await db.query(
      'UPDATE leads SET name=?, email=?, phone=?, company=?, source=?, status=?, value=?, assigned_to=?, tags=? WHERE id=?',
      [name, email, phone||null, company||null, source, status, value||0, assigned_to||null, tagsStr, req.params.id]
    );
    const [updated] = await db.query('SELECT * FROM leads WHERE id = ?', [req.params.id]);
    const [notes] = await db.query('SELECT * FROM notes WHERE lead_id = ?', [req.params.id]);
    updated[0].notes = notes;
    updated[0].tags = tagsStr ? tagsStr.split(',') : [];
    res.json(updated[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post('/:id/notes', auth, async (req, res) => {
  try {
    const { text } = req.body;
    await db.query('INSERT INTO notes (lead_id, text, author) VALUES (?, ?, ?)',
      [req.params.id, text, req.user.username]);
    const [notes] = await db.query('SELECT * FROM notes WHERE lead_id = ?', [req.params.id]);
    res.json(notes);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id/notes/:noteId', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM notes WHERE id = ? AND lead_id = ?', [req.params.noteId, req.params.id]);
    const [notes] = await db.query('SELECT * FROM notes WHERE lead_id = ?', [req.params.id]);
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM leads WHERE id = ?', [req.params.id]);
    res.json({ message: 'Lead supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;