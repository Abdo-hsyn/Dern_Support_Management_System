import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const roleDashboard = {
  customer: '/customer/dashboard',
  technician: '/technician/dashboard',
  staff: '/staff/dashboard',
  admin: '/admin/dashboard',
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark ds-navbar">
      <div className="container-fluid px-4">
        <Link className="navbar-brand d-flex align-items-center gap-2" to={user ? roleDashboard[user.role] : '/'}>
          <i className="bi bi-tools fs-4"></i>
          <span className="fw-bold">Dern-Support</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to={roleDashboard[user.role]}>
                    <i className="bi bi-speedometer2 me-1"></i>Dashboard
                  </Link>
                </li>
                {user.role === 'customer' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/customer/repairs/new">
                        <i className="bi bi-plus-circle me-1"></i>New Request
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/customer/repairs">
                        <i className="bi bi-clipboard-list me-1"></i>My Repairs
                      </Link>
                    </li>
                  </>
                )}
                {user.role === 'technician' && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/technician/repairs">
                      <i className="bi bi-wrench me-1"></i>My Repairs
                    </Link>
                  </li>
                )}
                {user.role === 'staff' && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/staff/repairs">
                      <i className="bi bi-list-task me-1"></i>Repair Queue
                    </Link>
                  </li>
                )}
                {user.role === 'admin' && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/users">
                        <i className="bi bi-people me-1"></i>Users
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/reports">
                        <i className="bi bi-bar-chart me-1"></i>Reports
                      </Link>
                    </li>
                  </>
                )}
                <li className="nav-item dropdown ms-lg-2">
                  <button className="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center gap-2"
                    data-bs-toggle="dropdown">
                    <i className="bi bi-person-circle"></i>
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <span className="dropdown-item-text text-muted small">
                        <i className="bi bi-shield-check me-1"></i>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2"></i>Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-light btn-sm ms-2" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
