import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/common/Spinner';

const ROLES = ['customer', 'technician', 'staff', 'admin'];

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', speciality: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api.get('/users').then(r => setUsers(r.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditUser(null);
    setForm({ name: '', email: '', password: '', role: 'customer', speciality: '' });
    setShowModal(true);
  };

  const openEdit = (u) => {
    setEditUser(u);
    setForm({ name: u.name, email: u.email, password: '', role: u.role, speciality: '' });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: '', text: '' });
    try {
      if (editUser) {
        const payload = { name: form.name, email: form.email, role: form.role };
        if (form.speciality) payload.speciality = form.speciality;
        await api.put(`/users/${editUser.id}`, payload);
        setMsg({ type: 'success', text: 'User updated.' });
      } else {
        await api.post('/users', form);
        setMsg({ type: 'success', text: 'User created.' });
      }
      setShowModal(false);
      load();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Operation failed.' });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await api.delete(`/users/${id}`);
      setMsg({ type: 'success', text: 'User deleted.' });
      load();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.message || 'Delete failed.' });
    }
  };

  const roleBadge = (role) => {
    const map = { admin: 'danger', staff: 'primary', technician: 'info', customer: 'secondary' };
    return <span className={`badge bg-${map[role] || 'secondary'}`}>{role}</span>;
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">User Management</h4>
          <p className="text-muted mb-0 small">Create, edit, and remove system users</p>
        </div>
        <button className="btn btn-primary ds-btn-primary" onClick={openCreate}>
          <i className="bi bi-person-plus me-2"></i>New User
        </button>
      </div>

      {msg.text && (
        <div className={`alert alert-${msg.type} alert-dismissible py-2 d-flex align-items-center gap-2`}>
          <i className={`bi bi-${msg.type === 'success' ? 'check' : 'exclamation'}-circle-fill`}></i>
          <span>{msg.text}</span>
          <button className="btn-close ms-auto" onClick={() => setMsg({ type: '', text: '' })}></button>
        </div>
      )}

      <div className="ds-card">
        <div className="ds-card-body p-0">
          {loading ? <Spinner /> : (
            <div className="table-responsive">
              <table className="table table-hover mb-0 ds-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="text-muted small">{u.id}</td>
                      <td className="fw-medium">{u.name}</td>
                      <td className="text-muted small">{u.email}</td>
                      <td>{roleBadge(u.role)}</td>
                      <td className="text-muted small">{new Date(u.created_at).toLocaleDateString()}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <button className="btn btn-outline-primary btn-sm" onClick={() => openEdit(u)}>
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(u.id)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{editUser ? 'Edit User' : 'Create New User'}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {msg.type === 'danger' && msg.text && (
                    <div className="alert alert-danger py-2 small">{msg.text}</div>
                  )}
                  <div className="mb-3">
                    <label className="form-label fw-medium">Full Name</label>
                    <input type="text" className="form-control" value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium">Email</label>
                    <input type="email" className="form-control" value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  {!editUser && (
                    <div className="mb-3">
                      <label className="form-label fw-medium">Password</label>
                      <input type="password" className="form-control" value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })} required={!editUser} />
                    </div>
                  )}
                  <div className="mb-3">
                    <label className="form-label fw-medium">Role</label>
                    <select className="form-select" value={form.role}
                      onChange={e => setForm({ ...form, role: e.target.value })}>
                      {ROLES.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
                    </select>
                  </div>
                  {form.role === 'technician' && (
                    <div className="mb-3">
                      <label className="form-label fw-medium">Speciality</label>
                      <input type="text" className="form-control"
                        placeholder="e.g. Hardware Repair & Diagnostics"
                        value={form.speciality}
                        onChange={e => setForm({ ...form, speciality: e.target.value })}
                        required={form.role === 'technician' && !editUser} />
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary ds-btn-primary" disabled={saving}>
                    {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                    {editUser ? 'Save Changes' : 'Create User'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
