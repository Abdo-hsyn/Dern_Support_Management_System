const pool = require('../config/db');

const getRepairs = async (req, res) => {
  try {
    let query, params = [];
    const { status, search } = req.query;

    if (req.user.role === 'customer') {
      query = `
        SELECT r.*, u.name AS customer_name,
          t_user.name AS technician_name
        FROM repairs r
        JOIN users u ON r.customer_id = u.id
        LEFT JOIN assignments a ON r.id = a.repair_id AND a.status = 'Active'
        LEFT JOIN technicians t ON a.technician_id = t.id
        LEFT JOIN users t_user ON t.user_id = t_user.id
        WHERE r.customer_id = ?
      `;
      params.push(req.user.id);
    } else if (req.user.role === 'technician') {
      query = `
        SELECT r.*, u.name AS customer_name,
          t_user.name AS technician_name
        FROM repairs r
        JOIN users u ON r.customer_id = u.id
        JOIN assignments a ON r.id = a.repair_id
        JOIN technicians t ON a.technician_id = t.id
        JOIN users t_user ON t.user_id = t_user.id
        WHERE t.user_id = ?
      `;
      params.push(req.user.id);
    } else {
      query = `
        SELECT r.*, u.name AS customer_name,
          t_user.name AS technician_name
        FROM repairs r
        JOIN users u ON r.customer_id = u.id
        LEFT JOIN assignments a ON r.id = a.repair_id AND a.status = 'Active'
        LEFT JOIN technicians t ON a.technician_id = t.id
        LEFT JOIN users t_user ON t.user_id = t_user.id
        WHERE 1=1
      `;
    }

    if (status && status !== 'All') {
      query += ` AND r.status = ?`;
      params.push(status);
    }
    if (search) {
      query += ` AND (r.title LIKE ? OR u.name LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY r.created_at DESC`;

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getRepairById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.*, u.name AS customer_name, u.email AS customer_email,
        t_user.name AS technician_name, t.speciality AS technician_speciality
       FROM repairs r
       JOIN users u ON r.customer_id = u.id
       LEFT JOIN assignments a ON r.id = a.repair_id AND a.status = 'Active'
       LEFT JOIN technicians t ON a.technician_id = t.id
       LEFT JOIN users t_user ON t.user_id = t_user.id
       WHERE r.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Repair not found' });

    if (req.user.role === 'customer' && rows[0].customer_id !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    const [notes] = await pool.query(
      `SELECT rn.*, u.name AS technician_name
       FROM repair_notes rn
       JOIN technicians t ON rn.technician_id = t.id
       JOIN users u ON t.user_id = u.id
       WHERE rn.repair_id = ?
       ORDER BY rn.created_at ASC`,
      [req.params.id]
    );

    res.json({ ...rows[0], notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createRepair = async (req, res) => {
  const { title, description, device_type, preferred_date } = req.body;
  if (!title || !description)
    return res.status(400).json({ message: 'Title and description are required' });

  try {
    const [result] = await pool.query(
      'INSERT INTO repairs (customer_id, title, description, device_type, preferred_date) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, title, description, device_type || 'Laptop', preferred_date || null]
    );
    res.status(201).json({ id: result.insertId, message: 'Repair request submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateRepair = async (req, res) => {
  const { status, title, description } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM repairs WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Repair not found' });

    const repair = rows[0];

    if (req.user.role === 'customer' && repair.customer_id !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    const updates = {};
    if (status) updates.status = status;
    if (title) updates.title = title;
    if (description) updates.description = description;

    if (Object.keys(updates).length === 0)
      return res.status(400).json({ message: 'No fields to update' });

    const fields = Object.keys(updates).map(k => `${k} = ?`).join(', ');
    const values = [...Object.values(updates), req.params.id];

    await pool.query(`UPDATE repairs SET ${fields} WHERE id = ?`, values);

    if (status === 'Completed') {
      await pool.query(
        "UPDATE assignments SET status = 'Completed' WHERE repair_id = ? AND status = 'Active'",
        [req.params.id]
      );
    }

    res.json({ message: 'Repair updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRepairs, getRepairById, createRepair, updateRepair };
