import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  return user ? children : <Navigate to="/login" />;
};

function AppContent() {
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();

  return (
    <Router>
      <div className="animated-background"></div>
      <Navbar onAddTask={() => setShowForm(true)} />
      <div className="container">
        <Routes>
          <Route path="/" element={
            <PrivateRoute>
              <Dashboard showForm={showForm} setShowForm={setShowForm} />
            </PrivateRoute>
          } />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
