const pool = require('../config/db');

const getDashboard = async (req, res) => {
  try {
    const [[{ total_users }]] = await pool.query('SELECT COUNT(*) AS total_users FROM users');
    const [[{ total_technicians }]] = await pool.query('SELECT COUNT(*) AS total_technicians FROM technicians');
    const [[{ total_repairs }]] = await pool.query('SELECT COUNT(*) AS total_repairs FROM repairs');
    const [[{ completed }]] = await pool.query("SELECT COUNT(*) AS completed FROM repairs WHERE status = 'Completed'");
    const [[{ in_progress }]] = await pool.query("SELECT COUNT(*) AS in_progress FROM repairs WHERE status = 'In Progress'");
    const [[{ pending }]] = await pool.query("SELECT COUNT(*) AS pending FROM repairs WHERE status = 'Pending'");
    const [[{ assigned }]] = await pool.query("SELECT COUNT(*) AS assigned FROM repairs WHERE status = 'Assigned'");

    const [techPerformance] = await pool.query(
      `SELECT u.name, t.speciality,
        COUNT(a.id) AS total_assigned,
        SUM(CASE WHEN r.status = 'Completed' THEN 1 ELSE 0 END) AS completed
       FROM technicians t
       JOIN users u ON t.user_id = u.id
       LEFT JOIN assignments a ON t.id = a.technician_id
       LEFT JOIN repairs r ON a.repair_id = r.id
       GROUP BY t.id, u.name, t.speciality
       ORDER BY completed DESC`
    );

    const [recentRepairs] = await pool.query(
      `SELECT r.id, r.title, r.status, r.created_at, u.name AS customer_name
       FROM repairs r JOIN users u ON r.customer_id = u.id
       ORDER BY r.created_at DESC LIMIT 5`
    );

    const uptime = 98;

    res.json({
      stats: { total_users, total_technicians, total_repairs, completed, in_progress, pending, assigned },
      techPerformance,
      recentRepairs,
      uptime,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboard };
