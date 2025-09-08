import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Reports from './components/Reports';
import Financials from './components/Financials';
import Compliance from './components/Compliance';
import DisposalReport from './components/DisposalReport';
import Settings from './components/Settings';
import Dashboard from './components/Dashboard';
import Register from './components/Register';
import AddNew from './components/AddNew';
import Procure from './components/Procure';
import Allocate from './components/Allocate';
import Transfer from './components/Transfer';
import Financial from './components/Financial';
import Disposal from './components/Disposal';
import Schedule from './components/Schedule';
import ServiceLog from './components/ServiceLog';
import Requests from './components/Requests';
import History from './components/History';
import User from './components/User';
import Login from './components/Login';
import NewAudit from './components/NewAudit';
import AuditPlan from './components/AuditPlan';
import AssignTeam from './components/AssignTeam';
import AuditExecute from './components/AuditExecute';
import AuditReview from './components/AuditReview'; // Import AuditReview

function MainApp({ setIsAuthenticated }) {
  const [activeScreen, setActiveScreen] = useState('dashboard');

  const handleNavClick = (screen) => {
    console.log(`Navigating to: ${screen}`);
    setActiveScreen(screen);
  };

  // Logout function
  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="container-fluid">
      <div className="row g-0">
        {/* Sidebar - 3 columns */}
        <aside className="col-12 col-md-2 col-lg-2 af-sidebar p-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <span className="af-brand">AssetFlow</span>
            <span
              className="rounded-circle bg-light d-inline-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32 }}
            >
              <i className="bi bi-grid-3x3-gap"></i>
            </span>
          </div>
          <nav className="nav flex-column af-nav">
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'dashboard' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('dashboard')}
            >
              <i className="bi bi-speedometer2"></i> <span>Dashboard</span>
            </a>

            <div className="af-section-title">Assets</div>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'register' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('register')}
            >
              <i className="bi bi-journal-text"></i> <span>Register</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'addnew' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('addnew')}
            >
              <i className="bi bi-plus-circle"></i> <span>Add New</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'procure' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('procure')}
            >
              <i className="bi bi-bag"></i> <span>Procure</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'allocate' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('allocate')}
            >
              <i className="bi bi-arrow-right-circle"></i> <span>Allocate</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'transfer' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('transfer')}
            >
              <i className="bi bi-truck"></i> <span>Transfer</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'financial' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('financial')}
            >
              <i className="bi bi-currency-dollar"></i> <span>Financial</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'disposal' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('disposal')}
            >
              <i className="bi bi-trash"></i> <span>Disposal</span>
            </a>

            <div className="af-section-title">Maintenance</div>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'requests' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('requests')}
            >
              <i className="bi bi-clipboard-check"></i> <span>Requests</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'service-log' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('service-log')}
            >
              <i className="bi bi-wrench"></i> <span>Service Log</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'schedule' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('schedule')}
            >
              <i className="bi bi-calendar-event"></i> <span>Schedule</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'history' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('history')}
            >
              <i className="bi bi-clock-history"></i> <span>History</span>
            </a>

            <div className="af-section-title">Reports</div>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'reports' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('reports')}
            >
              <i className="bi bi-graph-up"></i> <span>Reports</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'financials' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('financials')}
            >
              <i className="bi bi-cash-coin"></i> <span>Financials</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'compliance' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('compliance')}
            >
              <i className="bi bi-shield-check"></i> <span>Compliance</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'disposalreport' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('disposalreport')}
            >
              <i className="bi bi-file-earmark-text"></i> <span>Disposal Report</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'settings' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('settings')}
            >
              <i className="bi bi-gear"></i> <span>Settings</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2 ${activeScreen === 'user' ? 'active' : ''}`}
              href="#"
              onClick={() => handleNavClick('user')}
            >
              <i className="bi bi-person-fill"></i> <span>User</span>
            </a>
            <a
              className={`nav-link d-flex align-items-center gap-2`}
              href="/login"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i> <span>Logout</span>
            </a>
          </nav>
        </aside>

        {/* Main content - 10 columns */}
        <main className="col-12 col-md-10 col-lg-10 p-3 p-lg-4">
          <div className="container-fluid content">
            {activeScreen === 'reports' && <Reports />}
            {activeScreen === 'financials' && <Financials />}
            {activeScreen === 'compliance' && <Compliance setActiveScreen={setActiveScreen} />}
            {activeScreen === 'disposalreport' && <DisposalReport />}
            {activeScreen === 'settings' && <Settings />}
            {activeScreen === 'dashboard' && <Dashboard />}
            {activeScreen === 'register' && <Register />}
            {activeScreen === 'addnew' && <AddNew />}
            {activeScreen === 'procure' && <Procure />}
            {activeScreen === 'allocate' && <Allocate />}
            {activeScreen === 'transfer' && <Transfer />}
            {activeScreen === 'financial' && <Financial />}
            {activeScreen === 'disposal' && <Disposal />}
            {activeScreen === 'history' && <History />}
            {activeScreen === 'schedule' && <Schedule />}
            {activeScreen === 'service-log' && <ServiceLog />}
            {activeScreen === 'requests' && <Requests />}
            {activeScreen === 'user' && <User />}
            {activeScreen === 'new-audit' && <NewAudit setActiveScreen={setActiveScreen} />}
            {activeScreen === 'audit-plan' && <AuditPlan setActiveScreen={setActiveScreen} />}
            {activeScreen === 'assign-team' && <AssignTeam setActiveScreen={setActiveScreen} />}
            {activeScreen === 'execute' && <AuditExecute setActiveScreen={setActiveScreen} />}
            {activeScreen === 'review' && <AuditReview setActiveScreen={setActiveScreen} />} {/* Add AuditReview component */}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <MainApp setIsAuthenticated={setIsAuthenticated} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;