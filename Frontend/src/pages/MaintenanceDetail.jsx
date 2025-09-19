import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const MaintenanceDetail = ({ isDarkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchMaintenanceRecord = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/maintenance-records/${id}`);
        setRecord(response.data);
      } catch (error) {
        console.error('Error fetching maintenance record:', error);
        setError('Failed to load maintenance record details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMaintenanceRecord();
  }, [id]);
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };
  
  const getStatusClass = (status) => {
    switch(status) {
      case 'Terminée':
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'En cours':
      case 'En maintenance':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Planifiée':
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };
  
  const translateStatus = (status) => {
    switch(status) {
      case 'completed': return 'Terminée';
      case 'scheduled': return 'Planifiée';
      case 'En maintenance': return 'En cours';
      default: return status;
    }
  };
  
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
            <p>{error}</p>
            <button 
              onClick={() => navigate(-1)} 
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  if (!record) {
    return (
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="text-center">
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Fiche d'intervention introuvable
            </h2>
            <button 
              onClick={() => navigate(-1)} 
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className={`text-xl lg:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Fiche d'intervention
              </h2>
              <p className={`mt-1 text-sm lg:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Détails de l'intervention de maintenance
              </p>
            </div>
            <div className="flex space-x-3">
              {record.equipment && (
                <Link
                  to={`/equipment/view/${record.equipment.id}`}
                  className={`inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm lg:text-base font-medium ${
                    isDarkMode 
                      ? 'text-white bg-gray-700 hover:bg-gray-600 border-gray-600' 
                      : 'text-gray-700 bg-white hover:bg-gray-50'
                  }`}
                >
                  Voir l'Équipement
                </Link>
              )}
              <button
                onClick={() => navigate(-1)}
                className={`inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm lg:text-base font-medium ${
                  isDarkMode 
                    ? 'text-white bg-gray-700 hover:bg-gray-600 border-gray-600' 
                    : 'text-gray-700 bg-white hover:bg-gray-50'
                }`}
              >
                Retour
              </button>
            </div>
          </div>
          
          <div className={`bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden ${isDarkMode ? 'text-white' : ''}`}>
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <h3 className="text-lg leading-6 font-medium">
                    {record.maintenance_type === 'preventive' ? 'Maintenance Préventive' : 
                     record.maintenance_type === 'corrective' ? 'Maintenance Corrective' : 
                     record.maintenance_type === 'upgrade' ? 'Mise à niveau' : 
                     record.maintenance_type}
                  </h3>
                  <p className={`mt-1 max-w-2xl text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {record.equipment?.designation || 'Équipement inconnu'}
                  </p>
                </div>
                <span className={`inline-flex items-center px-3 py-1 mt-2 sm:mt-0 rounded-full text-sm font-medium ${getStatusClass(record.status)}`}>
                  {translateStatus(record.status)}
                </span>
              </div>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-5 sm:p-6">
              <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Date d'intervention
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">
                    {formatDate(record.maintenance_date)}
                  </dd>
                </div>
                
                {record.next_maintenance_date && (
                  <div>
                    <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Prochaine maintenance
                    </dt>
                    <dd className="mt-1 text-sm font-semibold">
                      {formatDate(record.next_maintenance_date)}
                    </dd>
                  </div>
                )}
                
                <div>
                  <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Technicien
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">
                    {record.technician_name || 'Non spécifié'}
                  </dd>
                </div>
                
                {record.cost && (
                  <div>
                    <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Coût
                    </dt>
                    <dd className="mt-1 text-sm font-semibold">
                      {record.cost} €
                    </dd>
                  </div>
                )}
                
                <div className="sm:col-span-2 lg:col-span-3">
                  <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Description
                  </dt>
                  <dd className="mt-1 text-sm">
                    {record.description || 'Aucune description fournie'}
                  </dd>
                </div>
                
                {record.actions_taken && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Actions effectuées
                    </dt>
                    <dd className="mt-1 text-sm">
                      {record.actions_taken}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceDetail;