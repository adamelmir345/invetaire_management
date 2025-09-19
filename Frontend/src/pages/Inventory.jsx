import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ActionButtons, AddButton } from '../components/ActionButtons';
import { useNotification } from '../contexts/NotificationContext';

const Inventory = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Utiliser les notifications
  const { notifySuccess, notifyError, notifyWarning, notifyInfo } = useNotification();

  // Load equipment data from API
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        setLoading(true);
        const response = await api.get('/equipments');
        setEquipment(response.data);
      } catch (error) {
        console.error('Error fetching equipment:', error);
        
        if (error.response && error.response.status === 401) {
          setError('Authentication required. Please login.');
        } else {
          setError('Failed to load equipment data. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchEquipment();
  }, []);

  const filteredEquipment = equipment.filter((item) =>
    item.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.serial_number?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (id) => {
    navigate(`/equipment/edit/${id}`);
  };

  const handleView = (id) => {
    navigate(`/equipment/view/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet équipement ?')) {
      try {
        await api.delete(`/equipments/${id}`);
        // Update the UI by removing the deleted item
        setEquipment(equipment.filter(item => item.id !== id));
        notifySuccess('Équipement supprimé avec succès');
      } catch (error) {
        console.error('Error deleting equipment:', error);
        
        if (error.response && error.response.status === 401) {
          notifyError('Authentification requise. Veuillez vous connecter.');
        } else if (error.response && error.response.status === 403) {
          notifyError('Vous n\'avez pas la permission de supprimer cet équipement.');
        } else {
          notifyError('Erreur lors de la suppression de l\'équipement. Veuillez réessayer plus tard.');
        }
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className={`text-xl lg:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Inventaire
              </h2>
              <p className={`mt-1 text-sm lg:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Gestion de votre inventaire d'équipements
              </p>
            </div>
            <AddButton 
              onClick={() => navigate('/equipment/new')} 
              label="Ajouter un équipement" 
            />
          </div>

          <div className="card">
            <div className="card-body">
              <div className="mb-4">
                <div className="max-w-md">
                  <label htmlFor="search" className="sr-only">Recherche</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="form-input pl-10"
                      placeholder="Rechercher par nom ou numéro de série..."
                    />
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="flex justify-center items-center h-32">
                  <div className="spinner"></div>
                </div>
              ) : error ? (
                <div className="p-4 text-center text-red-600 bg-red-100 rounded">
                  {error}
                </div>
              ) : filteredEquipment.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-gray-500 dark:text-gray-400">Aucun équipement trouvé</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className={`min-w-full divide-y divide-gray-200 dark:divide-gray-700 ${
                    isDarkMode ? 'dark:text-gray-300' : ''
                  }`}>
                    <thead className={isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}>
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Équipement
                        </th>
                        <th scope="col" className="hidden sm:table-cell px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          N° Série
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Statut
                        </th>
                        <th scope="col" className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Type
                        </th>
                        <th scope="col" className="relative px-6 py-3">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${
                      isDarkMode ? 'bg-gray-800' : 'bg-white'
                    }`}>
                      {filteredEquipment.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150">
                          <td className={`px-6 py-4 whitespace-nowrap ${
                            isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            <div className="flex flex-col">
                              <span className="text-sm lg:text-base font-medium">{item.designation}</span>
                              <span className="sm:hidden text-xs lg:text-sm text-gray-500 dark:text-gray-400">
                                {item.serial_number}
                              </span>
                            </div>
                          </td>
                          <td className={`hidden sm:table-cell px-6 py-4 whitespace-nowrap text-sm lg:text-base ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {item.serial_number}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm lg:text-base font-medium ${
                              item.status === 'En service'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : item.status === 'En maintenance'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className={`hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm lg:text-base ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {item.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end">
                              <ActionButtons
                                item={item}
                                onView={() => handleView(item.id)}
                                onEdit={() => handleEdit(item.id)}
                                onDelete={() => handleDelete(item.id)}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory; 