import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const TechRepairDetail = () => {
  const { id } = useParams();
  const [repair, setRepair] = useState(null);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const load = () => {
    setLoading(true);
    api.get(`/repairs/${id}`).then(r => {
      setRepair(r.data);
      setNewStatus(r.data.status);
    }).finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleStatusUpdate = async () => {
    setSaving(true);
    try {
      await api.put(`/repairs/${id}`, { status: newStatus });
      setMsg({ type: 'success', text: 'Status updated successfully.' });
      load();
    } catch (e) {
      setMsg({ type: 'danger', text: e.response?.data?.message || 'Failed to update.' });
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSaving(true);
    try {
      await api.post(`/repairs/${id}/notes`, { note });
      setNote('');
      setMsg({ type: 'success', text: 'Note added.' });
      load();
    } catch (e) {
      setMsg({ type: 'danger', text: e.response?.data?.message || 'Failed to add note.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container py-4"><Spinner /></div>;
  if (!repair) return <div className="container py-4"><div className="alert alert-danger">Repair not found.</div></div>;

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <div className="mb-4 d-flex align-items-center gap-3 flex-wrap">
        <Link to="/technician/repairs" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-arrow-left me-1"></i>Back
        </Link>
        <h5 className="fw-bold mb-0">Repair #{repair.id.toString().padStart(4, '0')}</h5>
        <StatusBadge status={repair.status} />
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type} py-2 d-flex align-items-center gap-2`}>
          <i className={`bi ${msg.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'}-fill`}></i>
          <span>{msg.text}</span>
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-7">
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-info-circle me-2 text-primary"></i>Repair Details</h6>
            </div>
            <div className="ds-card-body">
              <dl className="row mb-0">
                <dt className="col-sm-4 text-muted">Customer</dt>
                <dd className="col-sm-8 fw-medium">{repair.customer_name}</dd>
                <dt className="col-sm-4 text-muted">Device</dt>
                <dd className="col-sm-8">{repair.device_type}</dd>
                <dt className="col-sm-4 text-muted">Problem</dt>
                <dd className="col-sm-8 fw-medium">{repair.title}</dd>
                <dt className="col-sm-4 text-muted">Description</dt>
                <dd className="col-sm-8">{repair.description}</dd>
              </dl>
            </div>
          </div>

          {/* Notes */}
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-journal-text me-2 text-primary"></i>Repair Notes</h6>
            </div>
            <div className="ds-card-body">
              {repair.notes?.length > 0 ? (
                <div className="ds-timeline mb-3">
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
              ) : <p className="text-muted small mb-3">No notes yet.</p>}

              <form onSubmit={handleAddNote}>
                <textarea className="form-control mb-2" rows="3"
                  placeholder="Add a repair note or update..."
                  value={note} onChange={e => setNote(e.target.value)} required />
                <button type="submit" className="btn btn-primary btn-sm ds-btn-primary" disabled={saving}>
                  <i className="bi bi-plus-circle me-1"></i>Add Note
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="ds-card">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-arrow-up-circle me-2 text-primary"></i>Update Status</h6>
            </div>
            <div className="ds-card-body">
              <select className="form-select mb-3" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                {['Assigned', 'In Progress', 'Completed'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button className="btn btn-primary w-100 ds-btn-primary" onClick={handleStatusUpdate} disabled={saving || newStatus === repair.status}>
                {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check2 me-2"></i>}
                Save Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechRepairDetail;
