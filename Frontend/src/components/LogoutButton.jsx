import api from '../services/api';

const LogoutButton = () => {
  const handleLogout = async () => {
    try {
      await api.post('/logout');
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      // Redirect or update UI as needed
      window.location.href = '/auth';
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">Déconnexion</button>;
};

export default LogoutButton; 