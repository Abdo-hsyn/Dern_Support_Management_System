import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const DEVICE_TYPES = ['Laptop', 'Desktop', 'Tablet', 'Phone', 'Printer', 'Other'];

const CreateRepair = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', device_type: 'Laptop', preferred_date: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/repairs', form);
      setSuccess(true);
      setTimeout(() => navigate('/customer/repairs'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 680 }}>
      <div className="mb-4">
        <Link to="/customer/dashboard" className="btn btn-link p-0 text-muted small">
          <i className="bi bi-arrow-left me-1"></i>Back to Dashboard
        </Link>
        <h4 className="fw-bold mt-2 mb-1">Create Repair Request</h4>
        <p className="text-muted small">Fill in the details of your repair issue</p>
      </div>

      {success && (
        <div className="alert alert-success d-flex align-items-center gap-2">
          <i className="bi bi-check-circle-fill"></i>
          <span>Request submitted successfully! Redirecting...</span>
        </div>
      )}
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2">
          <i className="bi bi-exclamation-circle-fill"></i>
          <span>{error}</span>
        </div>
      )}

      <div className="ds-card">
        <div className="ds-card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium">Device Type</label>
              <select name="device_type" className="form-select" value={form.device_type} onChange={handleChange}>
                {DEVICE_TYPES.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium">Problem Title <span className="text-danger">*</span></label>
              <input type="text" name="title" className="form-control"
                placeholder="e.g. Laptop not turning on"
                value={form.title} onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium">Description <span className="text-danger">*</span></label>
              <textarea name="description" className="form-control" rows="4"
                placeholder="Describe the issue in detail..."
                value={form.description} onChange={handleChange} required />
            </div>

            <div className="mb-4">
              <label className="form-label fw-medium">Preferred Date</label>
              <input type="date" name="preferred_date" className="form-control"
                value={form.preferred_date} onChange={handleChange}
                min={new Date().toISOString().split('T')[0]} />
              <div className="form-text">Optional — when would you prefer the repair?</div>
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary ds-btn-primary flex-grow-1" disabled={loading}>
                {loading ? (
                  <><span className="spinner-border spinner-border-sm me-2"></span>Submitting...</>
                ) : (
                  <><i className="bi bi-send me-2"></i>Submit Request</>
                )}
              </button>
              <Link to="/customer/repairs" className="btn btn-outline-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateRepair;
