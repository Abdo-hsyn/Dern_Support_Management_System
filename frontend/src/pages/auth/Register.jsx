import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/customer/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ds-auth-page">
      <div className="ds-auth-card">
        <div className="ds-auth-brand">
          <i className="bi bi-tools"></i>
          <h1>Dern-Support</h1>
          <p>Computer Repair &amp; Technical Support</p>
        </div>

        <h2 className="ds-auth-title">Create Account</h2>
        <p className="ds-auth-subtitle">Register to submit repair requests</p>

        {error && (
          <div className="alert alert-danger py-2 d-flex align-items-center gap-2">
            <i className="bi bi-exclamation-circle-fill"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Full Name</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-person"></i></span>
              <input type="text" name="name" className="form-control"
                placeholder="Your full name" value={form.name}
                onChange={handleChange} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium">Email address</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-envelope"></i></span>
              <input type="email" name="email" className="form-control"
                placeholder="you@example.com" value={form.email}
                onChange={handleChange} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium">Password</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock"></i></span>
              <input type="password" name="password" className="form-control"
                placeholder="Minimum 6 characters" value={form.password}
                onChange={handleChange} required />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label fw-medium">Confirm Password</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock-fill"></i></span>
              <input type="password" name="confirm" className="form-control"
                placeholder="Repeat your password" value={form.confirm}
                onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 ds-btn-primary" disabled={loading}>
            {loading ? (
              <><span className="spinner-border spinner-border-sm me-2"></span>Creating account...</>
            ) : (
              <><i className="bi bi-person-check me-2"></i>Register</>
            )}
          </button>
        </form>

        <p className="text-center mt-4 mb-0 text-muted small">
          Already have an account?{' '}
          <Link to="/login" className="ds-link fw-medium">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
