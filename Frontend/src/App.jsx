import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import EquipmentForm from './pages/EquipmentForm';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Auth from './pages/Auth';
import Landing from './pages/Landing';
import Profile from './pages/Profile';
import MaintenanceHistory from './pages/MaintenanceHistory';
import MaintenanceDetail from './pages/MaintenanceDetail';
import Provenances from './pages/Provenances';
import Fonctionnaires from './pages/Fonctionnaires';
import Services from './pages/Services';
import ProtectedRoute from './components/ProtectedRoute';
import { NotificationProvider } from './contexts/NotificationContext';
import NotificationContext from './contexts/NotificationContext';
import NotificationContainer from './components/NotificationContainer';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <NotificationProvider>
      <BrowserRouter>
        <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        <Routes>
          {/* Routes publiques */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          
          {/* Routes protégées */}
          <Route path="/dashboard" element={
            <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
              <Dashboard isDarkMode={isDarkMode} />
            </ProtectedLayout>
          } />
          <Route path="/inventory" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'service_metier']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Inventory isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/equipment/new" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <EquipmentForm isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/equipment/edit/:id" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <EquipmentForm isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/equipment/view/:id" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'service_metier']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <EquipmentForm isDarkMode={isDarkMode} viewOnly={true} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          {/* Maintenance History Routes */}
          <Route path="/maintenance" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'service_metier']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <MaintenanceHistory isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/equipment/:equipmentId/maintenance" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'service_metier']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <MaintenanceHistory isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/maintenance/:id" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'service_metier']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <MaintenanceDetail isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Reports isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/users" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Users isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/provenances" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Provenances isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/fonctionnaires" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Fonctionnaires isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/services" element={
            <ProtectedRoute allowedRoles={['admin', 'gestionnaire']}>
              <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
                <Services isDarkMode={isDarkMode} />
              </ProtectedLayout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedLayout isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
              <Profile isDarkMode={isDarkMode} />
            </ProtectedLayout>
          } />
          
          {/* Redirection pour les routes inconnues */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </div>
      </BrowserRouter>
    </NotificationProvider>
  );
}

// Composant layout pour les pages protégées
const ProtectedLayout = ({ children, isDarkMode, toggleDarkMode }) => {
  // Rediriger vers la page d'authentification si l'utilisateur n'est pas connecté
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  // Hook pour accéder au contexte de notification
  const { notifications, removeNotification } = React.useContext(NotificationContext);
  
  return (
    <>
      <Navbar 
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <NotificationContainer 
        notifications={notifications}
        removeNotification={removeNotification}
      />
      <div className="pt-14 transition-colors duration-300">
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </>
  );
};

export default App;
