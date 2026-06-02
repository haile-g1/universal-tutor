import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Pricing from './pages/Pricing';
import Materials from './pages/Materials';
import VideoLesson from './pages/VideoLesson';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background font-sans">
          <Routes>
            {/* Pages with Navbar */}
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <Home />
                </>
              }
            />
            <Route
              path="/pricing"
              element={
                <>
                  <Navbar />
                  <Pricing />
                </>
              }
            />
            <Route
              path="/login"
              element={
                <>
                  <Navbar />
                  <Login />
                </>
              }
            />
            
            {/* Protected Routes */}
            <Route
              path="/materials"
              element={
                <ProtectedRoute requirePremium={true}>
                  <Navbar />
                  <Materials />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/materials/video/:id"
              element={
                <ProtectedRoute requirePremium={true}>
                  <VideoLesson />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster position="top-right" closeButton richColors />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;