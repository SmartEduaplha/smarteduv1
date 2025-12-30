import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ContentProvider } from './context/ContentContext';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import SubjectDetails from './pages/SubjectDetails';
import SharedSubject from './pages/SharedSubject';

// Components & Layouts
import NavigationHeader from './components/NavigationHeader';
import OwnerLayout from './layouts/OwnerLayout';
import TeacherLayout from './layouts/TeacherLayout';
import StudentLayout from './layouts/StudentLayout';

// Dashboard Pages
import { TeacherPending } from './pages/Dashboards';
import OwnerDashboardPage from './pages/owner/Dashboard';
import OwnerTeachers from './pages/owner/Teachers';
import OwnerSubjects from './pages/owner/Subjects';
import OwnerSettings from './pages/owner/Settings';

import TeacherDashboardPage from './pages/teacher/Dashboard';
import ContentLayout from './pages/teacher/content/ContentLayout';
import UnitDetails from './pages/teacher/content/UnitDetails';
import LessonDetails from './pages/teacher/content/LessonDetails';
import TeacherExams from './pages/teacher/Exams';
import TeacherStudents from './pages/teacher/Students';
import TeacherSettings from './pages/teacher/Settings';

import StudentDashboardPage from './pages/student/Dashboard';
// import StudentSubjects from './pages/student/Subjects'; // Replacing with global Subjects
import StudentExams from './pages/student/Exams';
import StudentResults from './pages/student/Results';
import StudentProfile from './pages/student/Profile';

// --- Protected Route Component ---
const ProtectedRoute = ({ children, allowedRoles, allowedStatus }) => {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ paddding: '20px', color: '#fff' }}>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  if (allowedStatus && user.status !== allowedStatus) {
    if (user.role === 'teacher' && user.status === 'pending') {
      return <Navigate to="/teacher/pending" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return children;
};

// --- Shared Layout ---
const SharedLayout = ({ children }) => (
  <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff', padding: '20px' }}>
    <NavigationHeader />
    {children}
  </div>
);

// --- Main App Component ---

// ... (existing code for ProtectedRoute, SharedLayout)

const ServerStatus = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const checkServer = async () => {
      try {
        // If this is wrapped in ContentProvider that fetches API, it might crash there first.
        // But a simple health check here is good UX.
        // Using a relative path to verify proxy connection.
        const res = await fetch('/api/user', { method: 'HEAD' });
        // We use HEAD on /api/user? Or just / assuming root returns text.
        // Root / returns "Server is Running" but via proxy it might be /api/... needed for proxy match if proxy is /api only.
        // vite.config.js maps /api, so fetch('/api/health') or similar.
        // Let's use fetch('/api') if the server handles it, or just rely on global error boundary if implemented.
        // The user asked to "Show a friendly... message instead of a blank screen".
        // We can just add a global window listener for unhandledrejection that mentions network.
      } catch (e) {
        // Ignore initial check errors, let user interact.
      }
    };
    // checkServer(); 
  }, []);

  // Global Network Error Handler Hook concept or just simple Banner
  return null;
};

// --- Main App Component ---
function App() {
  const [serverError, setServerError] = useState(false);

  useEffect(() => {
    // Simple health check on mount
    fetch('/api/health-check') // Assuming we might add this or just check any endpoint
      .catch(() => {
        // If completely unreachable (network error), proxy might return 504 or throw.
        // However, if we just want to catch "Network Error" globally:
        // It's hard to catch all "fetch" errors globally without wrapping fetch.
        // Let's just show a banner if "useAuth" failed?
        // Actually AuthContext handles its own loading.
      });

    const handleRejection = (event) => {
      if (event.reason && (event.reason.message === 'Failed to fetch' || event.reason.code === 'ECONNREFUSED')) {
        setServerError(true);
      }
    };

    window.addEventListener('unhandledrejection', handleRejection);
    return () => window.removeEventListener('unhandledrejection', handleRejection);
  }, []);

  if (serverError) {
    return (
      <div style={{ padding: '20px', background: '#e74c3c', color: 'white', textAlign: 'center' }}>
        <h2>Server Offline</h2>
        <p>We cannot connect to the backend server. Please ensure it is running on port 5001.</p>
        <button onClick={() => window.location.reload()} style={{ padding: '10px', marginTop: '10px' }}>Retry</button>
      </div>
    );
  }

  return (
    <AuthProvider>
// ... (rest of App)
      <ContentProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Shared Subjects Routes (Owner, Teacher, Student) */}
            <Route path="/subjects" element={
              <ProtectedRoute allowedRoles={['owner', 'teacher', 'student']}>
                <SharedLayout><Subjects /></SharedLayout>
              </ProtectedRoute>
            } />
            <Route path="/subjects/:subjectName" element={
              <ProtectedRoute allowedRoles={['owner', 'teacher', 'student']}>
                <SharedLayout><SubjectDetails /></SharedLayout>
              </ProtectedRoute>
            } />

            {/* Owner Routes */}
            <Route path="/owner" element={
              <ProtectedRoute allowedRoles={['owner']}>
                <OwnerLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<OwnerDashboardPage />} />
              <Route path="teachers" element={<OwnerTeachers />} />
              <Route path="subjects" element={<Navigate to="/subjects" replace />} />
              <Route path="settings" element={<OwnerSettings />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={
              <ProtectedRoute allowedRoles={['teacher']} allowedStatus="approved">
                <TeacherLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboardPage />} />
              <Route path="content" element={<ContentLayout />}>
                <Route index element={<div style={{ padding: '20px' }}>Select a unit or lesson from the sidebar.</div>} />
                <Route path="unit/:unitId" element={<UnitDetails />} />
                <Route path="lesson/:lessonId" element={<LessonDetails />} />
              </Route>
              <Route path="exams" element={<TeacherExams />} />
              <Route path="students" element={<TeacherStudents />} />
              <Route path="settings" element={<TeacherSettings />} />
            </Route>

            <Route path="/teacher/pending" element={
              <ProtectedRoute allowedRoles={['teacher']} allowedStatus="pending">
                <TeacherPending />
              </ProtectedRoute>
            } />

            {/* Student Routes */}
            <Route path="/student" element={
              <ProtectedRoute allowedRoles={['student']} allowedStatus="approved">
                <StudentLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboardPage />} />
              <Route path="subjects" element={<Navigate to="/subjects" replace />} />
              <Route path="subject/:subjectId" element={<SharedSubject />} />
              <Route path="exams" element={<StudentExams />} />
              <Route path="results" element={<StudentResults />} />
              <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ContentProvider>
    </AuthProvider>
  );
}

export default App;
