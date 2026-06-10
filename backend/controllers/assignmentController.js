const pool = require('../config/db');

const getAssignments = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, r.title AS repair_title, r.status AS repair_status,
        u.name AS customer_name, t_user.name AS technician_name
       FROM assignments a
       JOIN repairs r ON a.repair_id = r.id
       JOIN users u ON r.customer_id = u.id
       JOIN technicians t ON a.technician_id = t.id
       JOIN users t_user ON t.user_id = t_user.id
       ORDER BY a.assigned_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createAssignment = async (req, res) => {
  const { repair_id, technician_id } = req.body;
  if (!repair_id || !technician_id)
    return res.status(400).json({ message: 'repair_id and technician_id are required' });

  try {
    const [repairs] = await pool.query('SELECT * FROM repairs WHERE id = ?', [repair_id]);
    if (repairs.length === 0) return res.status(404).json({ message: 'Repair not found' });

    await pool.query(
      "UPDATE assignments SET status = 'Completed' WHERE repair_id = ? AND status = 'Active'",
      [repair_id]
    );

    const [result] = await pool.query(
      'INSERT INTO assignments (repair_id, technician_id) VALUES (?, ?)',
      [repair_id, technician_id]
    );

    await pool.query("UPDATE repairs SET status = 'Assigned' WHERE id = ?", [repair_id]);

    res.status(201).json({ id: result.insertId, message: 'Technician assigned successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAssignments, createAssignment };
