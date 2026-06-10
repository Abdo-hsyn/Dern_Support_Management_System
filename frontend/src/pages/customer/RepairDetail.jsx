import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import StatusBadge from '../../components/common/StatusBadge';
import Spinner from '../../components/common/Spinner';

const RepairDetail = () => {
  const { id } = useParams();
  const [repair, setRepair] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/repairs/${id}`)
      .then(r => setRepair(r.data))
      .catch(() => setError('Repair not found or access denied.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container py-4"><Spinner /></div>;
  if (error) return (
    <div className="container py-4">
      <div className="alert alert-danger">{error}</div>
      <Link to="/customer/repairs" className="btn btn-outline-secondary btn-sm">Back</Link>
    </div>
  );

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <div className="mb-4 d-flex align-items-center gap-3">
        <Link to="/customer/repairs" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-arrow-left me-1"></i>Back
        </Link>
        <div>
          <h5 className="fw-bold mb-0">Repair #{repair.id.toString().padStart(4, '0')}</h5>
        </div>
        <StatusBadge status={repair.status} />
      </div>

      <div className="row g-3">
        <div className="col-md-8">
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-info-circle me-2 text-primary"></i>Repair Information</h6>
            </div>
            <div className="ds-card-body">
              <dl className="row mb-0">
                <dt className="col-sm-4 text-muted">Device Type</dt>
                <dd className="col-sm-8">{repair.device_type}</dd>
                <dt className="col-sm-4 text-muted">Problem Title</dt>
                <dd className="col-sm-8 fw-medium">{repair.title}</dd>
                <dt className="col-sm-4 text-muted">Description</dt>
                <dd className="col-sm-8">{repair.description}</dd>
                <dt className="col-sm-4 text-muted">Status</dt>
                <dd className="col-sm-8"><StatusBadge status={repair.status} /></dd>
                <dt className="col-sm-4 text-muted">Submitted</dt>
                <dd className="col-sm-8">{new Date(repair.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
                {repair.preferred_date && (
                  <>
                    <dt className="col-sm-4 text-muted">Preferred Date</dt>
                    <dd className="col-sm-8">{new Date(repair.preferred_date).toLocaleDateString('en-GB')}</dd>
                  </>
                )}
              </dl>
            </div>
          </div>

          {/* Notes Timeline */}
          <div className="ds-card">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-journal-text me-2 text-primary"></i>Repair Notes</h6>
            </div>
            <div className="ds-card-body">
              {repair.notes && repair.notes.length > 0 ? (
                <div className="ds-timeline">
                  {repair.notes.map((note, i) => (
                    <div key={note.id} className={`ds-timeline-item ${i === repair.notes.length - 1 ? 'last' : ''}`}>
                      <div className="ds-timeline-dot"></div>
                      <div className="ds-timeline-content">
                        <div className="d-flex justify-content-between align-items-start mb-1">
                          <span className="fw-medium small">{note.technician_name}</span>
                          <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                            {new Date(note.created_at).toLocaleString('en-GB')}
                          </span>
                        </div>
                        <p className="mb-0 text-muted">{note.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted mb-0 text-center py-3">
                  <i className="bi bi-chat-left-dots me-2"></i>No notes yet. Updates will appear here.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="ds-card mb-3">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-person-badge me-2 text-primary"></i>Assigned Technician</h6>
            </div>
            <div className="ds-card-body text-center">
              {repair.technician_name ? (
                <>
                  <div className="ds-avatar mb-2">
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <p className="fw-medium mb-1">{repair.technician_name}</p>
                  <p className="text-muted small mb-0">{repair.technician_speciality}</p>
                </>
              ) : (
                <p className="text-muted mb-0 small">
                  <i className="bi bi-hourglass me-2"></i>Not yet assigned
                </p>
              )}
            </div>
          </div>

          <div className="ds-card">
            <div className="ds-card-header">
              <h6 className="fw-bold mb-0"><i className="bi bi-signpost me-2 text-primary"></i>Status Track</h6>
            </div>
            <div className="ds-card-body">
              {['Pending', 'Assigned', 'In Progress', 'Completed'].map((s, i) => {
                const statuses = ['Pending', 'Assigned', 'In Progress', 'Completed'];
                const currentIdx = statuses.indexOf(repair.status);
                const isDone = i <= currentIdx;
                return (
                  <div key={s} className={`d-flex align-items-center gap-2 mb-2 ${isDone ? '' : 'text-muted'}`}>
                    <i className={`bi ${isDone ? 'bi-check-circle-fill text-success' : 'bi-circle'}`}></i>
                    <span className={`small ${isDone ? 'fw-medium' : ''}`}>{s}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepairDetail;
