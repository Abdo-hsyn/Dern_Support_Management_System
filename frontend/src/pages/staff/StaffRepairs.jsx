import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const StaffRepairs = () => {
  const [repairs, setRepairs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [assigning, setAssigning] = useState(null);
  const [selectedTech, setSelectedTech] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });

  const load = useCallback(() => {
    setLoading(true);
    const params = {};
    if (filter !== 'All') params.status = filter;
    if (search) params.search = search;
    Promise.all([
      api.get('/repairs', { params }),
      api.get('/users/technicians'),
    ]).then(([r, t]) => {
      setRepairs(r.data);
      setTechnicians(t.data);
    }).finally(() => setLoading(false));
  }, [filter, search]);

  useEffect(() => { load(); }, [load]);

  const handleAssign = async (repairId) => {
    if (!selectedTech) return;
    try {
      await api.post('/assignments', { repair_id: repairId, technician_id: parseInt(selectedTech) });
      setMsg({ type: 'success', text: 'Technician assigned successfully.' });
      setAssigning(null);
      setSelectedTech('');
      load();
    } catch (e) {
      setMsg({ type: 'danger', text: e.response?.data?.message || 'Assignment failed.' });
    }
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Repair Queue</h4>
        <p className="text-muted mb-0 small">Search, filter, and assign technicians to repair requests</p>
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type} alert-dismissible py-2 d-flex align-items-center gap-2`}>
          <i className={`bi bi-${msg.type === 'success' ? 'check' : 'exclamation'}-circle-fill`}></i>
          <span>{msg.text}</span>
          <button type="button" className="btn-close ms-auto" onClick={() => setMsg({ type: '', text: '' })}></button>
        </div>
      )}

      {/* Controls */}
      <div className="row g-2 mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-search"></i></span>
            <input type="text" className="form-control" placeholder="Search by title or customer..."
              value={search} onChange={e => setSearch(e.target.value)} />
            {search && (
              <button className="btn btn-outline-secondary" onClick={() => setSearch('')}>
                <i className="bi bi-x"></i>
              </button>
            )}
          </div>
        </div>
        <div className="col-md-6 d-flex gap-2 flex-wrap">
          {['All', 'Pending', 'Assigned', 'In Progress', 'Completed'].map(s => (
            <button key={s}
              className={`btn btn-sm rounded-pill px-3 ${filter === s ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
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
              <table className="table table-hover mb-0 ds-table align-middle">
                <thead>
                  <tr><th>#</th><th>Customer</th><th>Issue</th><th>Device</th><th>Technician</th><th>Status</th><th>Date</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {repairs.map(r => (
                    <>
                      <tr key={r.id}>
                        <td className="text-muted small">#{r.id.toString().padStart(4, '0')}</td>
                        <td className="fw-medium">{r.customer_name}</td>
                        <td>{r.title}</td>
                        <td><span className="badge bg-light text-dark border">{r.device_type}</span></td>
                        <td className="small">{r.technician_name || <span className="text-muted fst-italic">Unassigned</span>}</td>
                        <td><StatusBadge status={r.status} /></td>
                        <td className="text-muted small">{new Date(r.created_at).toLocaleDateString()}</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Link to={`/staff/repairs/${r.id}`} className="btn btn-outline-primary btn-sm">
                              <i className="bi bi-eye"></i>
                            </Link>
                            {r.status !== 'Completed' && (
                              <button className="btn btn-outline-warning btn-sm"
                                onClick={() => setAssigning(assigning === r.id ? null : r.id)}>
                                <i className="bi bi-person-plus"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      {assigning === r.id && (
                        <tr key={`assign-${r.id}`} className="table-light">
                          <td colSpan="8" className="py-2 px-3">
                            <div className="d-flex align-items-center gap-2">
                              <span className="small fw-medium">Assign Technician:</span>
                              <select className="form-select form-select-sm" style={{ maxWidth: 220 }}
                                value={selectedTech} onChange={e => setSelectedTech(e.target.value)}>
                                <option value="">-- Select technician --</option>
                                {technicians.map(t => (
                                  <option key={t.technician_id} value={t.technician_id}>
                                    {t.name} — {t.speciality}
                                  </option>
                                ))}
                              </select>
                              <button className="btn btn-success btn-sm" onClick={() => handleAssign(r.id)} disabled={!selectedTech}>
                                Confirm
                              </button>
                              <button className="btn btn-outline-secondary btn-sm" onClick={() => setAssigning(null)}>Cancel</button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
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

export default StaffRepairs;
