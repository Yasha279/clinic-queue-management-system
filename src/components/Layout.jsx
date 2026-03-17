import React from 'react';
import { Outlet, Navigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Removed icons

const Layout = ({ allowedRoles }) => {
  const { user, logout } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role ? user.role.toLowerCase() : 'patient';

  if (allowedRoles && !allowedRoles.includes(role)) {
    // If user's role isn't allowed here, redirect to their main dashboard safely
    const defaultRoute = ['admin', 'patient', 'receptionist', 'doctor'].includes(role) ? `/${role}` : '/login';
    return <Navigate to={defaultRoute} replace />;
  }

  const roleLinks = {
    admin: [
      { path: '/admin', label: 'Dashboard' },
    ],
    patient: [
      { path: '/patient', label: 'My Appointments' },
      { path: '/patient', label: 'Book Appointment' },
      { path: '/patient', label: 'Prescriptions' },
      { path: '/patient', label: 'Reports' },
    ],
    receptionist: [
      { path: '/receptionist', label: 'Daily Queue' },
    ],
    doctor: [
      { path: '/doctor', label: 'Today\'s Queue' },
    ]
  };

  const links = roleLinks[role] || [];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">
            <span>Clinic Queue</span>
          </div>
          <p className="mt-1" style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
            {user.clinicName}
          </p>
        </div>
        
        <nav className="sidebar-nav">
          {links.map((link) => {
            return (
              <NavLink 
                key={link.path} 
                to={link.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end
              >
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button onClick={logout} className="logout-btn">
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
