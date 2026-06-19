import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import DashboardLayout from './components/DashboardLayout';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import StudentAdmission from './pages/StudentAdmission';
import Profile from './pages/Profile';
import Attendance from './pages/Attendance';
import Academics from './pages/Academics';
import Fees from './pages/Fees';
import Transport from './pages/Transport';
import Library from './pages/Library';
import Discipline from './pages/Discipline';
import HealthRecords from './pages/HealthRecords';
import Reports from './pages/Reports';
import TeacherPortal from './pages/TeacherPortal';
import ParentDashboard from './pages/ParentDashboard';
import GateEntry from './pages/GateEntry';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Pages Wrapped in DashboardLayout */}
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <AdminDashboard />
            </DashboardLayout>
          }
        />
        <Route
          path="/admission"
          element={
            <DashboardLayout>
              <StudentAdmission />
            </DashboardLayout>
          }
        />
        <Route
          path="/profile"
          element={
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          }
        />
        <Route
          path="/attendance"
          element={
            <DashboardLayout>
              <Attendance />
            </DashboardLayout>
          }
        />
        <Route
          path="/academics"
          element={
            <DashboardLayout>
              <Academics />
            </DashboardLayout>
          }
        />
        <Route
          path="/fees"
          element={
            <DashboardLayout>
              <Fees />
            </DashboardLayout>
          }
        />
        <Route
          path="/transport"
          element={
            <DashboardLayout>
              <Transport />
            </DashboardLayout>
          }
        />
        <Route
          path="/library"
          element={
            <DashboardLayout>
              <Library />
            </DashboardLayout>
          }
        />
        <Route
          path="/discipline"
          element={
            <DashboardLayout>
              <Discipline />
            </DashboardLayout>
          }
        />
        <Route
          path="/health"
          element={
            <DashboardLayout>
              <HealthRecords />
            </DashboardLayout>
          }
        />
        <Route
          path="/reports"
          element={
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          }
        />
        <Route
          path="/teacher"
          element={
            <DashboardLayout>
              <TeacherPortal />
            </DashboardLayout>
          }
        />
        <Route
          path="/parent"
          element={
            <DashboardLayout>
              <ParentDashboard />
            </DashboardLayout>
          }
        />
        <Route
          path="/exit"
          element={
            <DashboardLayout>
              <GateEntry />
            </DashboardLayout>
          }
        />

        {/* Fallback Redirects */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

