import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const STATUSES = ['All', 'Pending', 'Assigned', 'In Progress', 'Completed'];

const CustomerRepairs = () => {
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">My Repair Requests</h4>
          <p className="text-muted mb-0 small">Track all your submitted repair requests</p>
        </div>
        <Link to="/customer/repairs/new" className="btn btn-primary ds-btn-primary">
          <i className="bi bi-plus-lg me-2"></i>New Request
        </Link>
      </div>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {STATUSES.map(s => (
          <button key={s}
            className={`btn btn-sm rounded-pill px-3 ${filter === s ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setFilter(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="ds-card">
        <div className="ds-card-body p-0">
          {loading ? <Spinner /> : repairs.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-inbox fs-1 text-muted"></i>
              <p className="text-muted mt-2">No repairs found{filter !== 'All' ? ` with status "${filter}"` : ''}.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 ds-table">
                <thead>
                  <tr>
                    <th>#</th><th>Title</th><th>Device</th><th>Technician</th><th>Status</th><th>Date</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {repairs.map(r => (
                    <tr key={r.id}>
                      <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                      <td className="fw-medium">{r.title}</td>
                      <td><span className="badge bg-light text-dark border">{r.device_type}</span></td>
                      <td className="text-muted small">{r.technician_name || <span className="text-warning">Unassigned</span>}</td>
                      <td><StatusBadge status={r.status} /></td>
                      <td className="text-muted small">{new Date(r.created_at).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/customer/repairs/${r.id}`} className="btn btn-outline-primary btn-sm">
                          <i className="bi bi-eye me-1"></i>View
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

export default CustomerRepairs;
