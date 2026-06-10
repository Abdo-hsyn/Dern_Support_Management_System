import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const TechnicianRepairs = () => {
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    setLoading(true);
    const params = filter !== 'All' ? { status: filter } : {};
    api.get('/repairs', { params }).then(r => setRepairs(r.data)).finally(() => setLoading(false));
  }, [filter]);

  return (
    <div className="container-fluid px-4 py-4">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">My Assigned Repairs</h4>
        <p className="text-muted mb-0 small">View and manage all your assigned repair jobs</p>
      </div>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['All', 'Assigned', 'In Progress', 'Completed'].map(s => (
          <button key={s}
            className={`btn btn-sm rounded-pill px-3 ${filter === s ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      <div className="ds-card">
        <div className="ds-card-body p-0">
          {loading ? <Spinner /> : repairs.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox fs-1"></i>
              <p className="mt-2">No repairs found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 ds-table">
                <thead>
                  <tr><th>#</th><th>Title</th><th>Customer</th><th>Device</th><th>Status</th><th>Date</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {repairs.map(r => (
                    <tr key={r.id}>
                      <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                      <td className="fw-medium">{r.title}</td>
                      <td className="text-muted small">{r.customer_name}</td>
                      <td><span className="badge bg-light text-dark border">{r.device_type}</span></td>
                      <td><StatusBadge status={r.status} /></td>
                      <td className="text-muted small">{new Date(r.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/technician/repairs/${r.id}`} className="btn btn-outline-primary btn-sm">
                          <i className="bi bi-pencil me-1"></i>Manage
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

export default TechnicianRepairs;
