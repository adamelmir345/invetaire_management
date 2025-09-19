import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Users = ({ isDarkMode }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'service_metier', // Default role
    password: '',
  });
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Tentative de récupération des utilisateurs...');
      const response = await api.get('/users');
      console.log('Réponse reçue:', response);
      setUsers(response.data);
    } catch (error) {
      console.error('Erreur détaillée:', error.response || error);
      setError('Erreur lors du chargement des utilisateurs. Vérifiez la console pour plus de détails.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.post('/users', newUser);
      setUsers([...users, response.data]); // Add new user to the state
      setShowAddUserModal(false);
      setNewUser({ name: '', email: '', role: 'service_metier', password: '' }); // Reset form
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'utilisateur:", error.response || error);
      setError(error.response?.data?.message || 'Erreur lors de l\'ajout.');
    }
  };

  const handleEditClick = (user) => {
    setEditUser({ ...user }); // Set the user to be edited
    setShowEditUserModal(true);
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    if (!editUser) return;
    setError(null);
    try {
      // Exclude password if not provided or empty
      const dataToUpdate = { ...editUser };
      if (!dataToUpdate.password) {
        delete dataToUpdate.password;
      }
      
      const response = await api.put(`/users/${editUser.id}`, dataToUpdate);
      setUsers(users.map(user => user.id === editUser.id ? response.data : user)); // Update user in state
      setShowEditUserModal(false);
      setEditUser(null); // Reset edit form
    } catch (error) {
      console.error("Erreur lors de la modification de l'utilisateur:", error.response || error);
      setError(error.response?.data?.message || 'Erreur lors de la modification.');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setError(null);
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter((user) => user.id !== id)); // Remove user from state
      } catch (error) {
        console.error("Erreur lors de la suppression de l'utilisateur:", error.response || error);
        setError(error.response?.data?.message || 'Erreur lors de la suppression.');
      }
    }
  };

  // Rest of the component rendering remains largely the same...
  // Add loading and error state handling in the JSX
  if (loading) return <div className="p-4">Chargement des utilisateurs...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className={`space-y-6 ${isDarkMode ? 'dark:text-white' : ''}`}>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Gestion des Utilisateurs</h2>
        <button
          onClick={() => setShowAddUserModal(true)}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Ajouter un Utilisateur
        </button>
      </div>

      {/* Display error messages if any */} 
      {error && !loading && (
         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Erreur!</strong>
            <span className="block sm:inline"> {error}</span>
          </div>
      )}

      <div className={`bg-white shadow rounded-lg ${isDarkMode ? 'dark:bg-gray-800' : ''}`}>
        <div className="overflow-x-auto">
          <table className={`min-w-full divide-y divide-gray-200 ${isDarkMode ? 'dark:divide-gray-700' : ''}`}>
            <thead className={`${isDarkMode ? 'dark:bg-gray-700' : 'bg-gray-50'}`}>
              <tr>
                <th
                  scope="col"
                  className={`px-3 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}
                >
                  Nom
                </th>
                <th
                  scope="col"
                  className={`px-3 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} uppercase tracking-wider hidden sm:table-cell`}
                >
                  Email
                </th>
                <th
                  scope="col"
                  className={`px-3 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}
                >
                  Rôle
                </th>
                <th
                  scope="col"
                  className={`px-3 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} uppercase tracking-wider hidden md:table-cell`}
                >
                  Créé le
                </th>
                <th
                  scope="col"
                  className={`px-3 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}
                >
                  Statut
                </th>
                <th scope="col" className="relative px-3 sm:px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className={`${isDarkMode ? 'dark:bg-gray-800' : 'bg-white'} divide-y divide-gray-200 dark:divide-gray-700`}>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className={`px-3 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'dark:text-white' : 'text-gray-900'}`}>
                    <div className="text-sm font-medium">{user.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 sm:hidden">{user.email}</div>
                  </td>
                  <td className={`px-3 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} hidden sm:table-cell`}>
                    {user.email}
                  </td>
                  <td className={`px-3 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'}`}>
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {user.role}
                    </span>
                  </td>
                  <td className={`px-3 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'dark:text-gray-300' : 'text-gray-500'} hidden md:table-cell`}>
                     {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.is_active || user.status === 'Actif' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}
                    >
                       {user.is_active || user.status === 'Actif' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleEditClick(user)}
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-3">
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 max-w-md w-full shadow-xl ${isDarkMode ? 'dark:text-white' : 'text-gray-900'}`}>
            <h3 className="text-lg font-medium mb-4">
              Ajouter un Nouvel Utilisateur
            </h3>
            <form onSubmit={handleAddUser} className="space-y-4">
               {/* Form fields for name, email, role, password */} 
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Nom</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                  required
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium">Rôle</label>
                <select
                  id="role"
                  name="role"
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                >
                  <option value="admin">Administrateur</option>
                  <option value="gestionnaire">Gestionnaire</option>
                  <option value="service_metier">Service métier</option>
                </select>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium">Mot de passe</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className={`inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md ${isDarkMode ? 'dark:text-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'text-gray-700 bg-white hover:bg-gray-50'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

       {/* Edit User Modal */} 
      {showEditUserModal && editUser && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 max-w-md w-full shadow-xl ${isDarkMode ? 'dark:text-white' : 'text-gray-900'}`}>
            <h3 className="text-lg font-medium mb-4">
              Modifier l'Utilisateur
            </h3>
            <form onSubmit={handleEditUser} className="space-y-4">
              {/* Form fields for name, email, role, status, password (optional) */} 
              <div>
                <label htmlFor="edit-name" className="block text-sm font-medium">Nom</label>
                <input
                  type="text"
                  id="edit-name"
                  name="name"
                  value={editUser.name}
                  onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                  required
                />
              </div>
              <div>
                <label htmlFor="edit-email" className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  id="edit-email"
                  name="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                  required
                />
              </div>
              <div>
                <label htmlFor="edit-role" className="block text-sm font-medium">Rôle</label>
                <select
                  id="edit-role"
                  name="role"
                  value={editUser.role}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                >
                  <option value="admin">Administrateur</option>
                  <option value="gestionnaire">Gestionnaire</option>
                  <option value="service_metier">Service métier</option>
                </select>
              </div>
              <div>
                <label htmlFor="edit-status" className="block text-sm font-medium">Statut</label>
                <select
                  id="edit-status"
                  name="status"
                  value={editUser.status === 'Actif' || editUser.is_active ? 'Actif' : 'Inactif'}
                  onChange={(e) => setEditUser({ ...editUser, status: e.target.value, is_active: e.target.value === 'Actif' })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                >
                  <option value="Actif">Actif</option>
                  <option value="Inactif">Inactif</option>
                </select>
              </div>
              <div>
                 <label htmlFor="edit-password" className="block text-sm font-medium">Nouveau mot de passe (laisser vide pour ne pas changer)</label>
                <input
                  type="password"
                  id="edit-password"
                  name="password"
                  placeholder="Laisser vide pour ne pas changer"
                  onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                  className={`mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${isDarkMode ? 'dark:bg-gray-700' : 'bg-white'}`}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditUserModal(false)}
                  className={`inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md ${isDarkMode ? 'dark:text-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' : 'text-gray-700 bg-white hover:bg-gray-50'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users; 