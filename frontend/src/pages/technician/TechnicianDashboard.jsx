import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../hooks/useAuth';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const TechnicianDashboard = () => {
  const { user } = useAuth();
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/repairs').then(r => setRepairs(r.data)).finally(() => setLoading(false));
  }, []);

  const pending = repairs.filter(r => r.status === 'Assigned');
  const inProgress = repairs.filter(r => r.status === 'In Progress');
  const completed = repairs.filter(r => r.status === 'Completed');

  return (
    <div className="container-fluid px-4 py-4">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Technician Dashboard</h4>
        <p className="text-muted mb-0 small">Welcome back, {user.name.split(' ')[0]} — here are your assigned repairs</p>
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: 'Total Assigned', value: repairs.length, icon: 'bi-clipboard2-check', color: 'primary' },
          { label: 'Needs Attention', value: pending.length, icon: 'bi-exclamation-circle', color: 'warning' },
          { label: 'In Progress', value: inProgress.length, icon: 'bi-arrow-repeat', color: 'info' },
          { label: 'Completed', value: completed.length, icon: 'bi-check-circle', color: 'success' },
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

      {loading ? <Spinner /> : (
        <div className="row g-3">
          <div className="col-lg-8">
            <div className="ds-card">
              <div className="ds-card-header d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0"><i className="bi bi-wrench me-2 text-primary"></i>My Repair Jobs</h6>
                <Link to="/technician/repairs" className="btn btn-link btn-sm p-0">View All</Link>
              </div>
              <div className="ds-card-body p-0">
                {repairs.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <i className="bi bi-inbox fs-1"></i>
                    <p className="mt-2">No repairs assigned yet.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover mb-0 ds-table">
                      <thead><tr><th>#</th><th>Title</th><th>Customer</th><th>Status</th><th></th></tr></thead>
                      <tbody>
                        {repairs.slice(0, 8).map(r => (
                          <tr key={r.id}>
                            <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                            <td className="fw-medium">{r.title}</td>
                            <td className="text-muted small">{r.customer_name}</td>
                            <td><StatusBadge status={r.status} /></td>
                            <td>
                              <Link to={`/technician/repairs/${r.id}`} className="btn btn-outline-primary btn-sm">
                                <i className="bi bi-pencil"></i>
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

          <div className="col-lg-4">
            <div className="ds-card">
              <div className="ds-card-header">
                <h6 className="fw-bold mb-0"><i className="bi bi-exclamation-triangle me-2 text-warning"></i>Needs Attention</h6>
              </div>
              <div className="ds-card-body">
                {pending.length === 0 ? (
                  <p className="text-muted text-center mb-0">All clear!</p>
                ) : pending.map(r => (
                  <div key={r.id} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                    <div>
                      <p className="fw-medium mb-0 small">{r.title}</p>
                      <span className="text-muted" style={{ fontSize: '0.75rem' }}>{r.customer_name}</span>
                    </div>
                    <Link to={`/technician/repairs/${r.id}`} className="btn btn-warning btn-sm">Open</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicianDashboard;
