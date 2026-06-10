const pool = require('../config/db');

const addNote = async (req, res) => {
  const { note } = req.body;
  const repairId = req.params.id;
  if (!note) return res.status(400).json({ message: 'Note text is required' });

  try {
    const [tech] = await pool.query('SELECT id FROM technicians WHERE user_id = ?', [req.user.id]);
    if (tech.length === 0) return res.status(403).json({ message: 'Not a technician' });

    await pool.query(
      'INSERT INTO repair_notes (repair_id, technician_id, note) VALUES (?, ?, ?)',
      [repairId, tech[0].id, note]
    );

    await pool.query(
      "UPDATE repairs SET status = 'In Progress' WHERE id = ? AND status = 'Assigned'",
      [repairId]
    );

    res.status(201).json({ message: 'Note added successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addNote };
