import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import IntroVideo from './pages/IntroVideo';
import Auth from './pages/Auth';
import Personalization from './pages/Personalization';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Journal from './pages/Journal';

// Feature pages
import Therapy from './pages/features/Therapy';
import SupportGroups from './pages/features/SupportGroups';
import Resources from './pages/features/Resources';
import MoodTracker from './pages/features/MoodTracker';
import CrisisSupport from './pages/features/CrisisSupport';
import Forums from './pages/features/Forums';
import VideoLibrary from './pages/features/VideoLibrary';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminResources from './pages/admin/AdminResources';
import AdminSessions from './pages/admin/AdminSessions';
import AdminUsers from './pages/admin/AdminUsers';

// Protected route wrapper
function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', background: '#0a0e1a' }}>Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

// Intro redirect
function IntroGate() {
  const { hasSeenIntro, user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  if (hasSeenIntro()) return <Navigate to="/auth" replace />;
  return <IntroVideo />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<IntroGate />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/personalize" element={<ProtectedRoute><Personalization /></ProtectedRoute>} />
      <Route path="/landing" element={<ProtectedRoute><Landing /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
      <Route path="/therapy" element={<ProtectedRoute><Therapy /></ProtectedRoute>} />
      <Route path="/groups" element={<ProtectedRoute><SupportGroups /></ProtectedRoute>} />
      <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
      <Route path="/mood" element={<ProtectedRoute><MoodTracker /></ProtectedRoute>} />
      <Route path="/crisis" element={<ProtectedRoute><CrisisSupport /></ProtectedRoute>} />
      <Route path="/forums" element={<ProtectedRoute><Forums /></ProtectedRoute>} />
      <Route path="/videos" element={<ProtectedRoute><VideoLibrary /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/resources" element={<ProtectedRoute adminOnly><AdminResources /></ProtectedRoute>} />
      <Route path="/admin/sessions" element={<ProtectedRoute adminOnly><AdminSessions /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
