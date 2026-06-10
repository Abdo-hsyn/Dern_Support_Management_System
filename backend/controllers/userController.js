const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const getUsers = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createUser = async (req, res) => {
  const { name, email, password, role, speciality } = req.body;
  if (!name || !email || !password || !role)
    return res.status(400).json({ message: 'All fields are required' });

  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashed, role]
    );

    if (role === 'technician') {
      if (!speciality) return res.status(400).json({ message: 'Speciality required for technician' });
      await pool.query('INSERT INTO technicians (user_id, speciality) VALUES (?, ?)', [result.insertId, speciality]);
    }

    res.status(201).json({ id: result.insertId, message: 'User created successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateUser = async (req, res) => {
  const { name, email, role, speciality } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;
    if (role) updates.role = role;

    if (Object.keys(updates).length > 0) {
      const fields = Object.keys(updates).map(k => `${k} = ?`).join(', ');
      await pool.query(`UPDATE users SET ${fields} WHERE id = ?`, [...Object.values(updates), req.params.id]);
    }

    if (role === 'technician' && speciality) {
      const [existing] = await pool.query('SELECT id FROM technicians WHERE user_id = ?', [req.params.id]);
      if (existing.length > 0) {
        await pool.query('UPDATE technicians SET speciality = ? WHERE user_id = ?', [speciality, req.params.id]);
      } else {
        await pool.query('INSERT INTO technicians (user_id, speciality) VALUES (?, ?)', [req.params.id, speciality]);
      }
    }

    res.json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    if (rows[0].id === req.user.id) return res.status(400).json({ message: 'Cannot delete your own account' });

    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getTechnicians = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.id AS technician_id, u.id AS user_id, u.name, u.email, t.speciality, t.created_at
       FROM technicians t JOIN users u ON t.user_id = u.id
       ORDER BY u.name ASC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser, getTechnicians };
