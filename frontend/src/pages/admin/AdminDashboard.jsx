import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/dashboard').then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container py-4"><Spinner /></div>;
  if (!data) return <div className="container py-4"><div className="alert alert-danger">Failed to load dashboard data.</div></div>;

  const { stats, techPerformance, recentRepairs, uptime } = data;

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Admin Dashboard</h4>
          <p className="text-muted mb-0 small">System overview and analytics</p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: 'Total Users', value: stats.total_users, icon: 'bi-people', color: 'primary' },
          { label: 'Technicians', value: stats.total_technicians, icon: 'bi-wrench', color: 'info' },
          { label: 'Total Repairs', value: stats.total_repairs, icon: 'bi-clipboard-data', color: 'secondary' },
          { label: 'System Uptime', value: `${uptime}%`, icon: 'bi-activity', color: 'success' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="col-6 col-lg-3">
            <div className={`ds-stat-card ds-stat-${color}`}>
              <div className="ds-stat-icon"><i className={`bi ${icon}`}></i></div>
              <div className="ds-stat-body">
                <span className="ds-stat-value">{value}</span>
                <span className="ds-stat-label">{label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: 'Pending', value: stats.pending, icon: 'bi-hourglass-split', color: 'warning', text: 'dark' },
          { label: 'Assigned', value: stats.assigned, icon: 'bi-person-check', color: 'info', text: 'dark' },
          { label: 'In Progress', value: stats.in_progress, icon: 'bi-arrow-repeat', color: 'primary', text: 'white' },
          { label: 'Completed', value: stats.completed, icon: 'bi-check-circle-fill', color: 'success', text: 'white' },
        ].map(({ label, value, icon, color, text }) => (
          <div key={label} className="col-6 col-lg-3">
            <div className={`card border-0 bg-${color} text-${text} rounded-3 p-3`}>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="fs-2 fw-bold">{value}</div>
                  <div className="small opacity-75">{label}</div>
                </div>
                <i className={`bi ${icon} fs-1 opacity-25`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <div className="ds-card">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-bar-chart me-2 text-primary"></i>Technician Performance</h6>
            </div>
            <div className="ds-card-body p-0">
              {techPerformance.length === 0 ? (
                <p className="text-center py-4 text-muted">No technician data.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0 ds-table">
                    <thead><tr><th>Technician</th><th>Speciality</th><th>Assigned</th><th>Completed</th><th>Rate</th></tr></thead>
                    <tbody>
                      {techPerformance.map((t, i) => {
                        const rate = t.total_assigned > 0 ? Math.round((t.completed / t.total_assigned) * 100) : 0;
                        return (
                          <tr key={i}>
                            <td className="fw-medium">{t.name}</td>
                            <td className="text-muted small">{t.speciality}</td>
                            <td className="text-center">{t.total_assigned}</td>
                            <td className="text-center text-success fw-medium">{t.completed}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <div className="progress flex-grow-1" style={{ height: 6 }}>
                                  <div className="progress-bar bg-success" style={{ width: `${rate}%` }}></div>
                                </div>
                                <span className="small text-muted">{rate}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="ds-card">
            <div className="ds-card-header d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-0"><i className="bi bi-clock-history me-2 text-primary"></i>Recent Activity</h6>
              <Link to="/admin/users" className="btn btn-link btn-sm p-0">Manage Users</Link>
            </div>
            <div className="ds-card-body p-0">
              {recentRepairs.map(r => (
                <div key={r.id} className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
                  <div>
                    <p className="mb-0 small fw-medium">{r.customer_name}</p>
                    <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>{r.title}</p>
                  </div>
                  <div className="text-end">
                    <StatusBadge status={r.status} />
                    <div className="text-muted mt-1" style={{ fontSize: '0.7rem' }}>
                      {new Date(r.created_at).toLocaleDateString('en-GB')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
