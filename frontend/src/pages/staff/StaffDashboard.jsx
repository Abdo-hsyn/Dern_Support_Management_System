import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const StaffDashboard = () => {
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/repairs').then(r => setRepairs(r.data)).finally(() => setLoading(false));
  }, []);

  const counts = {
    total: repairs.length,
    pending: repairs.filter(r => r.status === 'Pending').length,
    inProgress: repairs.filter(r => r.status === 'In Progress').length,
    completed: repairs.filter(r => r.status === 'Completed').length,
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Staff Dashboard</h4>
        <p className="text-muted mb-0 small">Manage repair requests and assign technicians</p>
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: 'Total Repairs', value: counts.total, icon: 'bi-clipboard-data', color: 'primary' },
          { label: 'Pending', value: counts.pending, icon: 'bi-hourglass-split', color: 'warning' },
          { label: 'In Progress', value: counts.inProgress, icon: 'bi-arrow-repeat', color: 'info' },
          { label: 'Completed', value: counts.completed, icon: 'bi-check-circle', color: 'success' },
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

      <div className="ds-card">
        <div className="ds-card-header d-flex justify-content-between align-items-center">
          <h6 className="fw-bold mb-0"><i className="bi bi-list-task me-2 text-primary"></i>Pending Repairs Queue</h6>
          <Link to="/staff/repairs" className="btn btn-link btn-sm p-0">View All</Link>
        </div>
        <div className="ds-card-body p-0">
          {loading ? <Spinner /> : repairs.filter(r => r.status === 'Pending').length === 0 ? (
            <div className="text-center py-4 text-muted">
              <i className="bi bi-check-all fs-1"></i>
              <p className="mt-2">No pending repairs.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 ds-table">
                <thead><tr><th>#</th><th>Customer</th><th>Issue</th><th>Device</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {repairs.filter(r => r.status === 'Pending').map(r => (
                    <tr key={r.id}>
                      <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                      <td className="fw-medium">{r.customer_name}</td>
                      <td>{r.title}</td>
                      <td><span className="badge bg-light text-dark border">{r.device_type}</span></td>
                      <td><StatusBadge status={r.status} /></td>
                      <td>
                        <Link to={`/staff/repairs/${r.id}`} className="btn btn-warning btn-sm">
                          <i className="bi bi-person-plus me-1"></i>Assign
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
