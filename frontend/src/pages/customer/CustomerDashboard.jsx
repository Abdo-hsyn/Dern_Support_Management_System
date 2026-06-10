import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../hooks/useAuth';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/repairs').then(r => setRepairs(r.data)).finally(() => setLoading(false));
  }, []);

  const counts = {
    total: repairs.length,
    pending: repairs.filter(r => r.status === 'Pending').length,
    inProgress: repairs.filter(r => ['Assigned', 'In Progress'].includes(r.status)).length,
    completed: repairs.filter(r => r.status === 'Completed').length,
  };

  const recent = repairs.slice(0, 5);

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Welcome, {user.name.split(' ')[0]}!</h4>
          <p className="text-muted mb-0 small">Here&apos;s an overview of your repair requests</p>
        </div>
        <Link to="/customer/repairs/new" className="btn btn-primary ds-btn-primary">
          <i className="bi bi-plus-lg me-2"></i>New Request
        </Link>
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: 'Total Repairs', value: counts.total, icon: 'bi-clipboard-data', color: 'primary' },
          { label: 'In Progress', value: counts.inProgress, icon: 'bi-arrow-repeat', color: 'info' },
          { label: 'Completed', value: counts.completed, icon: 'bi-check-circle', color: 'success' },
          { label: 'Pending', value: counts.pending, icon: 'bi-hourglass-split', color: 'warning' },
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
          <h6 className="fw-bold mb-0"><i className="bi bi-clock-history me-2 text-primary"></i>My Recent Repairs</h6>
          <Link to="/customer/repairs" className="btn btn-link btn-sm p-0">View All</Link>
        </div>
        <div className="ds-card-body p-0">
          {loading ? <Spinner /> : recent.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-inbox fs-1 text-muted"></i>
              <p className="text-muted mt-2">No repair requests yet.</p>
              <Link to="/customer/repairs/new" className="btn btn-primary btn-sm">Submit your first request</Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 ds-table">
                <thead>
                  <tr>
                    <th>#ID</th><th>Title</th><th>Device</th><th>Status</th><th>Date</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map(r => (
                    <tr key={r.id}>
                      <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                      <td className="fw-medium">{r.title}</td>
                      <td><span className="badge bg-light text-dark border">{r.device_type}</span></td>
                      <td><StatusBadge status={r.status} /></td>
                      <td className="text-muted small">{new Date(r.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/customer/repairs/${r.id}`} className="btn btn-outline-primary btn-sm">
                          <i className="bi bi-eye"></i>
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

export default CustomerDashboard;
