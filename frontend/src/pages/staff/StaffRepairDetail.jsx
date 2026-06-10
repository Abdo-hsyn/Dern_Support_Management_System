import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const StaffRepairDetail = () => {
  const { id } = useParams();
  const [repair, setRepair] = useState(null);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTech, setSelectedTech] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([api.get(`/repairs/${id}`), api.get('/users/technicians')])
      .then(([r, t]) => { setRepair(r.data); setTechnicians(t.data); })
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleAssign = async () => {
    if (!selectedTech) return;
    setSaving(true);
    try {
      await api.post('/assignments', { repair_id: parseInt(id), technician_id: parseInt(selectedTech) });
      setMsg({ type: 'success', text: 'Technician assigned.' });
      setSelectedTech('');
      load();
    } catch (e) {
      setMsg({ type: 'danger', text: e.response?.data?.message || 'Failed.' });
    } finally { setSaving(false); }
  };

  if (loading) return <div className="container py-4"><Spinner /></div>;
  if (!repair) return <div className="container py-4"><div className="alert alert-danger">Not found.</div></div>;

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <div className="mb-4 d-flex align-items-center gap-3">
        <Link to="/staff/repairs" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-arrow-left me-1"></i>Back
        </Link>
        <h5 className="fw-bold mb-0">Repair #{repair.id.toString().padStart(4, '0')}</h5>
        <StatusBadge status={repair.status} />
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type} py-2 alert-dismissible d-flex align-items-center gap-2`}>
          <i className={`bi bi-${msg.type === 'success' ? 'check' : 'exclamation'}-circle-fill`}></i>
          <span>{msg.text}</span>
          <button className="btn-close ms-auto" onClick={() => setMsg({ type: '', text: '' })}></button>
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-7">
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-info-circle me-2 text-primary"></i>Repair Information</h6>
            </div>
            <div className="ds-card-body">
              <dl className="row mb-0">
                <dt className="col-sm-4 text-muted">Customer</dt>
                <dd className="col-sm-8 fw-medium">{repair.customer_name}</dd>
                <dt className="col-sm-4 text-muted">Email</dt>
                <dd className="col-sm-8 small">{repair.customer_email}</dd>
                <dt className="col-sm-4 text-muted">Device</dt>
                <dd className="col-sm-8">{repair.device_type}</dd>
                <dt className="col-sm-4 text-muted">Problem</dt>
                <dd className="col-sm-8 fw-medium">{repair.title}</dd>
                <dt className="col-sm-4 text-muted">Description</dt>
                <dd className="col-sm-8">{repair.description}</dd>
                <dt className="col-sm-4 text-muted">Submitted</dt>
                <dd className="col-sm-8 small">{new Date(repair.created_at).toLocaleDateString('en-GB')}</dd>
              </dl>
            </div>
          </div>

          <div className="ds-card">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-journal-text me-2 text-primary"></i>Repair Notes</h6>
            </div>
            <div className="ds-card-body">
              {repair.notes?.length > 0 ? (
                <div className="ds-timeline">
                  {repair.notes.map((n, i) => (
                    <div key={n.id} className={`ds-timeline-item ${i === repair.notes.length - 1 ? 'last' : ''}`}>
                      <div className="ds-timeline-dot"></div>
                      <div className="ds-timeline-content">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="fw-medium small">{n.technician_name}</span>
                          <span className="text-muted" style={{ fontSize: '0.75rem' }}>{new Date(n.created_at).toLocaleString('en-GB')}</span>
                        </div>
                        <p className="mb-0 text-muted">{n.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <p className="text-muted mb-0 small text-center py-2">No notes yet.</p>}
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-person-badge me-2 text-primary"></i>Assigned Technician</h6>
            </div>
            <div className="ds-card-body text-center">
              {repair.technician_name ? (
                <>
                  <div className="ds-avatar mb-2"><i className="bi bi-person-fill"></i></div>
                  <p className="fw-medium mb-1">{repair.technician_name}</p>
                  <p className="text-muted small mb-0">{repair.technician_speciality}</p>
                </>
              ) : <p className="text-muted mb-0 small"><i className="bi bi-hourglass me-2"></i>Not yet assigned</p>}
            </div>
          </div>

          {repair.status !== 'Completed' && (
            <div className="ds-card">
              <div className="ds-card-header">
                <h6 className="fw-bold mb-0"><i className="bi bi-person-plus me-2 text-warning"></i>Assign Technician</h6>
              </div>
              <div className="ds-card-body">
                <select className="form-select mb-3" value={selectedTech} onChange={e => setSelectedTech(e.target.value)}>
                  <option value="">-- Select technician --</option>
                  {technicians.map(t => (
                    <option key={t.technician_id} value={t.technician_id}>
                      {t.name} — {t.speciality}
                    </option>
                  ))}
                </select>
                <button className="btn btn-warning w-100" onClick={handleAssign} disabled={!selectedTech || saving}>
                  {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check2 me-2"></i>}
                  Confirm Assignment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffRepairDetail;
