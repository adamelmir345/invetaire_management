import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AddButton } from '../components/ActionButtons';
import { useNotification } from '../contexts/NotificationContext';

const Dashboard = ({ isDarkMode }) => {
  const [equipmentData, setEquipmentData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Utiliser les notifications
  const { notifySuccess, notifyError, notifyWarning, notifyInfo } = useNotification();

  // Charger les données des équipements depuis l'API
  const loadEquipmentData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/equipments', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setEquipmentData(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des équipements:', error);
    } finally {
      setLoading(false);
    }
  }, [notifyInfo, notifyError]);

  // Charger les données initiales
  useEffect(() => {
    loadEquipmentData();
    
    // Configurer un intervalle pour rafraîchir les données toutes les 60 secondes
    const intervalId = setInterval(() => {
      loadEquipmentData();
    }, 60000);
    
    // Nettoyer l'intervalle lors du démontage du composant
    return () => clearInterval(intervalId);
  }, [loadEquipmentData]);

  // Calculer les statistiques
  const getStatistics = () => {
    if (equipmentData.length === 0) {
      return {
        total: 0,
        enService: 0,
        enMaintenance: 0,
        horsService: 0
      };
    }

    return {
      total: equipmentData.length,
      enService: equipmentData.filter(item => item.status === 'En service').length,
      enMaintenance: equipmentData.filter(item => item.status === 'En maintenance').length,
      horsService: equipmentData.filter(item => item.status === 'Hors service').length
    };
  };

  const stats = getStatistics();

  // Générer les alertes dynamiques basées sur les équipements
  const generateAlerts = useCallback(() => {
    const alerts = [];
    
    // Compter les équipements récemment ajoutés (dans les 7 derniers jours)
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const recentlyAdded = equipmentData.filter(item => {
      const createdAt = new Date(item.created_at);
      return createdAt >= sevenDaysAgo;
    }).length;
    
    if (recentlyAdded > 0) {
      alerts.push({
        id: 1,
        title: 'Équipements récemment ajoutés',
        count: recentlyAdded,
        severity: 'info',
        date: "Aujourd'hui"
      });
    }
    
    // Alerte pour les équipements en maintenance
    const inMaintenance = equipmentData.filter(item => item.status === 'En maintenance').length;
    if (inMaintenance > 0) {
      alerts.push({
        id: 2,
        title: 'Équipements en maintenance',
        count: inMaintenance,
        severity: 'warning',
        date: "Aujourd'hui"
      });
    }
    
    // Alerte pour les équipements hors service
    const outOfService = equipmentData.filter(item => item.status === 'Hors service').length;
    if (outOfService > 0) {
      alerts.push({
        id: 3,
        title: 'Équipements hors service',
        count: outOfService,
        severity: 'critical',
        date: "Aujourd'hui"
      });
    }
    
    return alerts;
  }, [equipmentData]);
  
  const alerts = generateAlerts();

  const [maintenanceHistory, setMaintenanceHistory] = useState([]);
  
  // Charger l'historique de maintenance depuis l'API
  const loadMaintenanceHistory = useCallback(async () => {
    try {
      const response = await axios.get('/api/maintenance-records', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        params: {
          limit: 4, // Limiter à 4 enregistrements pour le tableau de bord
          sort: 'date',
          order: 'desc'
        }
      });
      
      setMaintenanceHistory(response.data.map(record => ({
        id: record.id,
        equipment: record.equipment?.designation || 'Équipement inconnu',
        type: record.type,
        date: record.date,
        status: record.status
      })));
    } catch (error) {
      console.error("Erreur lors du chargement de l'historique de maintenance:", error);
      setMaintenanceHistory([]);
    }
  }, []);
  
  useEffect(() => {
    loadMaintenanceHistory();
    
    // Rafraîchir l'historique de maintenance avec les données du dashboard
    const intervalId = setInterval(() => {
      loadMaintenanceHistory();
    }, 60000);
    
    return () => clearInterval(intervalId);
  }, [loadMaintenanceHistory]);

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col space-y-6">
          {/* En-tête */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Tableau de bord
              </h1>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Vue d'ensemble de votre inventaire
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <AddButton
                onClick={() => window.location.href = '/equipment/new'}
                label="Ajouter un Équipement"
              />
              <Link
                to="/reports"
                className="btn btn-secondary inline-flex items-center justify-center"
              >
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Voir les Rapports
              </Link>
            </div>
          </div>

          {/* Vue d'ensemble des équipements */}
          <div className="card">
            <div className="card-header flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Aperçu des équipements
              </h2>
              <Link to="/inventory" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-sm font-medium">
                Voir l'inventaire complet
              </Link>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="flex justify-center items-center h-40">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <p className="text-sm text-blue-600 dark:text-blue-400">Total Équipements</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <p className="text-sm text-green-600 dark:text-green-400">En service</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.enService}</p>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <p className="text-sm text-yellow-600 dark:text-yellow-400">En maintenance</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.enMaintenance}</p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">Hors service</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.horsService}</p>
                  </div>
                </div>
              )}
              
              {/* Diagramme visuel simple */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Répartition par statut</h3>
                <div className="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  {!loading && stats.total > 0 && (
                    <>
                      <div 
                        className="h-6 bg-green-500 dark:bg-green-600 float-left transition-all duration-500" 
                        style={{ width: `${(stats.enService / stats.total) * 100}%` }} 
                      ></div>
                      <div 
                        className="h-6 bg-yellow-500 dark:bg-yellow-600 float-left transition-all duration-500" 
                        style={{ width: `${(stats.enMaintenance / stats.total) * 100}%` }} 
                      ></div>
                      <div 
                        className="h-6 bg-red-500 dark:bg-red-600 float-left transition-all duration-500" 
                        style={{ width: `${(stats.horsService / stats.total) * 100}%` }} 
                      ></div>
                    </>
                  )}
                </div>
                <div className="flex flex-wrap gap-4 mt-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 dark:bg-green-600 rounded-full mr-2"></div>
                    <span className="text-gray-600 dark:text-gray-300">En service</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 dark:bg-yellow-600 rounded-full mr-2"></div>
                    <span className="text-gray-600 dark:text-gray-300">En maintenance</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 dark:bg-red-600 rounded-full mr-2"></div>
                    <span className="text-gray-600 dark:text-gray-300">Hors service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid de deux colonnes pour les alertes et l'historique */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Alertes */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                  Alertes récentes
                </h2>
              </div>
              <div className="card-body space-y-4">
                {alerts.map(alert => (
                  <div 
                    key={alert.id} 
                    className={`p-3 rounded-md ${
                      alert.severity === 'critical' 
                        ? 'bg-red-50 dark:bg-red-900/20' 
                        : alert.severity === 'warning'
                        ? 'bg-yellow-50 dark:bg-yellow-900/20'
                        : 'bg-blue-50 dark:bg-blue-900/20'
                    }`}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mt-0.5">
                        <svg className={`h-5 w-5 ${
                          alert.severity === 'critical' 
                            ? 'text-red-500 dark:text-red-400' 
                            : alert.severity === 'warning'
                            ? 'text-yellow-500 dark:text-yellow-400'
                            : 'text-blue-500 dark:text-blue-400'
                        }`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          {alert.severity === 'critical' ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          ) : alert.severity === 'warning' ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          )}
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className={`text-sm font-medium ${
                          alert.severity === 'critical' 
                            ? 'text-red-800 dark:text-red-300' 
                            : alert.severity === 'warning'
                            ? 'text-yellow-800 dark:text-yellow-300'
                            : 'text-blue-800 dark:text-blue-300'
                        }`}>
                          {alert.title} <span className="font-bold">({alert.count})</span>
                        </p>
                        <p className={`text-xs mt-1 ${
                          alert.severity === 'critical' 
                            ? 'text-red-700 dark:text-red-400' 
                            : alert.severity === 'warning'
                            ? 'text-yellow-700 dark:text-yellow-400'
                            : 'text-blue-700 dark:text-blue-400'
                        }`}>
                          {alert.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                <Link to="/reports" className="block mt-4 text-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300">
                  Voir toutes les alertes
                </Link>
              </div>
            </div>

            {/* Historique des Maintenances */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                  Historique des Maintenances
                </h2>
              </div>
              <div className="card-body">
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Équipement
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Statut
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {maintenanceHistory.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {item.equipment}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                            {item.date}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span
                              className={`badge ${
                                item.status === 'Terminée'
                                  ? 'badge-success'
                                  : item.status === 'En cours'
                                  ? 'badge-warning'
                                  : 'badge-info'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link to="/maintenance" className="block mt-4 text-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300">
                  Voir tout l'historique
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 