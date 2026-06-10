import { useState, useEffect } from 'react';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const AdminReports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/dashboard').then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container py-4"><Spinner /></div>;
  if (!data) return <div className="container py-4"><div className="alert alert-danger">Failed to load reports.</div></div>;

  const { stats, techPerformance, recentRepairs } = data;
  const total = stats.total_repairs || 1;

  return (
    <div className="container-fluid px-4 py-4">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Reports &amp; Analytics</h4>
        <p className="text-muted mb-0 small">System-wide statistics and performance metrics</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="ds-card h-100">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-pie-chart me-2 text-primary"></i>Repairs Overview</h6>
            </div>
            <div className="ds-card-body">
              {[
                { label: 'Pending', value: stats.pending, color: '#ffc107' },
                { label: 'Assigned', value: stats.assigned, color: '#0dcaf0' },
                { label: 'In Progress', value: stats.in_progress, color: '#0d6efd' },
                { label: 'Completed', value: stats.completed, color: '#198754' },
              ].map(({ label, value, color }) => (
                <div key={label} className="mb-3">
                  <div className="d-flex justify-content-between small mb-1">
                    <span className="fw-medium">{label}</span>
                    <span className="text-muted">{value} / {stats.total_repairs}</span>
                  </div>
                  <div className="progress" style={{ height: 10, borderRadius: 6 }}>
                    <div className="progress-bar" style={{ width: `${Math.round((value / total) * 100)}%`, backgroundColor: color, borderRadius: 6 }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="ds-card h-100">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-card-checklist me-2 text-primary"></i>System Summary</h6>
            </div>
            <div className="ds-card-body">
              {[
                { label: 'Total Users', value: stats.total_users, icon: 'bi-people' },
                { label: 'Technicians', value: stats.total_technicians, icon: 'bi-wrench' },
                { label: 'Total Repairs', value: stats.total_repairs, icon: 'bi-clipboard-data' },
                { label: 'Completion Rate', value: `${Math.round((stats.completed / total) * 100)}%`, icon: 'bi-graph-up' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                  <div className="d-flex align-items-center gap-2">
                    <i className={`bi ${icon} text-primary`}></i>
                    <span className="small">{label}</span>
                  </div>
                  <span className="fw-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="ds-card mb-4">
        <div className="ds-card-header">
          <h6 className="fw-bold mb-0"><i className="bi bi-person-lines-fill me-2 text-primary"></i>Technician Performance</h6>
        </div>
        <div className="ds-card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 ds-table">
              <thead><tr><th>Name</th><th>Speciality</th><th>Assigned</th><th>Completed</th><th>Completion Rate</th></tr></thead>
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
                          <div className="progress flex-grow-1" style={{ height: 8 }}>
                            <div className="progress-bar bg-success" style={{ width: `${rate}%` }}></div>
                          </div>
                          <span className="small fw-medium">{rate}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="ds-card">
        <div className="ds-card-header">
          <h6 className="fw-bold mb-0"><i className="bi bi-clock-history me-2 text-primary"></i>Recent Repairs</h6>
        </div>
        <div className="ds-card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 ds-table">
              <thead><tr><th>#</th><th>Customer</th><th>Title</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {recentRepairs.map(r => (
                  <tr key={r.id}>
                    <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                    <td className="fw-medium">{r.customer_name}</td>
                    <td>{r.title}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td className="text-muted small">{new Date(r.created_at).toLocaleDateString('en-GB')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
