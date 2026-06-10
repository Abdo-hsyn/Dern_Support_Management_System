import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerRepairs from './pages/customer/CustomerRepairs';
import CreateRepair from './pages/customer/CreateRepair';
import RepairDetail from './pages/customer/RepairDetail';

import TechnicianDashboard from './pages/technician/TechnicianDashboard';
import TechnicianRepairs from './pages/technician/TechnicianRepairs';
import TechRepairDetail from './pages/technician/TechRepairDetail';

import StaffDashboard from './pages/staff/StaffDashboard';
import StaffRepairs from './pages/staff/StaffRepairs';
import StaffRepairDetail from './pages/staff/StaffRepairDetail';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminReports from './pages/admin/AdminReports';

import { Unauthorized, NotFound } from './pages/ErrorPages';

const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const map = { customer: '/customer/dashboard', technician: '/technician/dashboard', staff: '/staff/dashboard', admin: '/admin/dashboard' };
  return <Navigate to={map[user.role] || '/login'} replace />;
};

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Public */}
          <Route path="/" element={<RoleRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Customer */}
          <Route path="/customer/dashboard" element={<ProtectedRoute roles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
          <Route path="/customer/repairs" element={<ProtectedRoute roles={['customer']}><CustomerRepairs /></ProtectedRoute>} />
          <Route path="/customer/repairs/new" element={<ProtectedRoute roles={['customer']}><CreateRepair /></ProtectedRoute>} />
          <Route path="/customer/repairs/:id" element={<ProtectedRoute roles={['customer']}><RepairDetail /></ProtectedRoute>} />

          {/* Technician */}
          <Route path="/technician/dashboard" element={<ProtectedRoute roles={['technician']}><TechnicianDashboard /></ProtectedRoute>} />
          <Route path="/technician/repairs" element={<ProtectedRoute roles={['technician']}><TechnicianRepairs /></ProtectedRoute>} />
          <Route path="/technician/repairs/:id" element={<ProtectedRoute roles={['technician']}><TechRepairDetail /></ProtectedRoute>} />

          {/* Staff */}
          <Route path="/staff/dashboard" element={<ProtectedRoute roles={['staff']}><StaffDashboard /></ProtectedRoute>} />
          <Route path="/staff/repairs" element={<ProtectedRoute roles={['staff']}><StaffRepairs /></ProtectedRoute>} />
          <Route path="/staff/repairs/:id" element={<ProtectedRoute roles={['staff']}><StaffRepairDetail /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><AdminReports /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
