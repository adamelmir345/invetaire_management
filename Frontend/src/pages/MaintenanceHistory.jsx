import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { AddButton } from '../components/ActionButtons';

const MaintenanceHistory = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const { equipmentId } = useParams();
  
  const [equipment, setEquipment] = useState(null);
  const [maintenanceRecords, setMaintenanceRecords] = useState([]);
  const [allEquipments, setAllEquipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    equipment_id: equipmentId || '',
    maintenance_date: new Date().toISOString().split('T')[0],
    maintenance_type: 'Préventive',
    description: '',
    actions_taken: '',
    technician_name: '',
    status: 'Terminée',
    next_maintenance_date: '',
    cost: '',
  });

  // Fetch equipment details if equipmentId is provided
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Fetch all equipment for the dropdown
        if (!equipmentId) {
          const equipmentsResponse = await api.get('/equipments');
          setAllEquipments(equipmentsResponse.data);
        }
        
        if (equipmentId) {
          // Fetch the specific equipment
          const equipmentResponse = await api.get(`/equipments/${equipmentId}`);
          setEquipment(equipmentResponse.data);
          
          // Fetch maintenance records for this equipment
          const recordsResponse = await api.get(`/equipments/${equipmentId}/maintenance-records`);
          setMaintenanceRecords(recordsResponse.data);
        } else {
          // Fetch all maintenance records
          const recordsResponse = await api.get('/maintenance-records');
          setMaintenanceRecords(recordsResponse.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load maintenance history. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [equipmentId]);

  const handleAddRecord = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      
      // Ensure equipment_id is set if we're on an equipment-specific page
      const dataToSubmit = { 
        ...formData,
        equipment_id: equipmentId || formData.equipment_id
      };
      
      // Vérifier que tous les champs obligatoires sont remplis
      if (!dataToSubmit.equipment_id) {
        setError('Veuillez sélectionner un équipement');
        setLoading(false);
        return;
      }
      
      if (!dataToSubmit.description) {
        setError('Veuillez saisir une description');
        setLoading(false);
        return;
      }
      
      // POST the new maintenance record
      const response = await api.post('/maintenance-records', dataToSubmit);
      
      // Add the new record to the state
      setMaintenanceRecords([response.data, ...maintenanceRecords]);
      
      // Close the modal and reset form
      setShowAddModal(false);
      setFormData({
        equipment_id: equipmentId || '',
        maintenance_date: new Date().toISOString().split('T')[0],
        maintenance_type: 'Préventive',
        description: '',
        actions_taken: '',
        technician_name: '',
        status: 'Terminée',
        next_maintenance_date: '',
        cost: '',
      });
      
      // Rafraîchir les données après ajout
      if (equipmentId) {
        const recordsResponse = await api.get(`/equipments/${equipmentId}/maintenance-records`);
        setMaintenanceRecords(recordsResponse.data);
      } else {
        const recordsResponse = await api.get('/maintenance-records');
        setMaintenanceRecords(recordsResponse.data);
      }
      
    } catch (error) {
      console.error('Error adding maintenance record:', error);
      if (error.response && error.response.data && error.response.data.error) {
        setError(`Erreur: ${error.response.data.error}`);
      } else if (error.response && error.response.status === 500) {
        setError('Erreur serveur. Veuillez vérifier que tous les champs sont correctement remplis.');
      } else {
        setError('Impossible d\'ajouter la maintenance. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className={`text-xl lg:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {equipment 
                  ? `Historique des Maintenances - ${equipment.designation}`
                  : 'Historique des Maintenances'}
              </h2>
              <p className={`mt-1 text-sm lg:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {equipment 
                  ? `Suivi des interventions sur l'équipement ${equipment.designation} (S/N: ${equipment.serial_number})`
                  : 'Suivi des interventions sur tous les équipements'}
              </p>
            </div>
            <div className="flex space-x-3">
              {equipment && (
                <Link
                  to={`/equipment/view/${equipmentId}`}
                  className={`inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm lg:text-base font-medium ${
                    isDarkMode 
                      ? 'text-white bg-gray-700 hover:bg-gray-600 border-gray-600' 
                      : 'text-gray-700 bg-white hover:bg-gray-50'
                  }`}
                >
                  Retour à l'Équipement
                </Link>
              )}
              <AddButton
                onClick={() => setShowAddModal(true)}
                label="Ajouter une Intervention"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
              <p>{error}</p>
            </div>
          )}

          <div className="card">
            <div className="card-body">
              {loading && maintenanceRecords.length === 0 ? (
                <div className="flex justify-center items-center h-32">
                  <div className="spinner"></div>
                </div>
              ) : maintenanceRecords.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-gray-500 dark:text-gray-400">
                    Aucun historique de maintenance trouvé
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className={`min-w-full divide-y divide-gray-200 dark:divide-gray-700 ${
                    isDarkMode ? 'dark:text-gray-300' : ''
                  }`}>
                    <thead className={isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}>
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Date
                        </th>
                        {!equipment && (
                          <th scope="col" className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                            Équipement
                          </th>
                        )}
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Type
                        </th>
                        <th scope="col" className="hidden sm:table-cell px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Description
                        </th>
                        <th scope="col" className="hidden lg:table-cell px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Technicien
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                          Statut
                        </th>
                        <th scope="col" className="relative px-6 py-3">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${
                      isDarkMode ? 'bg-gray-800' : 'bg-white'
                    }`}>
                      {maintenanceRecords.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150">
                          <td className={`px-6 py-4 whitespace-nowrap ${
                            isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            <div className="flex flex-col">
                              <span className="text-sm lg:text-base font-medium">{formatDate(record.maintenance_date)}</span>
                              <span className="sm:hidden text-xs lg:text-sm text-gray-500 dark:text-gray-400 truncate max-w-[150px]">
                                {record.description}
                              </span>
                            </div>
                          </td>
                          {!equipment && (
                            <td className={`hidden md:table-cell px-6 py-4 whitespace-nowrap ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {record.equipment?.designation || 'N/A'}
                            </td>
                          )}
                          <td className={`px-6 py-4 whitespace-nowrap text-sm lg:text-base ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {record.maintenance_type === 'preventive' ? 'Préventive' : 
                             record.maintenance_type === 'corrective' ? 'Corrective' : 
                             record.maintenance_type}
                          </td>
                          <td className={`hidden sm:table-cell px-6 py-4 ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            <div className="text-sm lg:text-base max-w-xs truncate">
                              {record.description}
                            </div>
                          </td>
                          <td className={`hidden lg:table-cell px-6 py-4 whitespace-nowrap text-sm lg:text-base ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            {record.technician_name || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm lg:text-base font-medium ${
                              record.status === 'completed' || record.status === 'Terminée'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : record.status === 'En maintenance' || record.status === 'En cours'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                : record.status === 'scheduled' || record.status === 'Planifiée'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                            }`}>
                              {record.status === 'completed' ? 'Terminée' :
                               record.status === 'scheduled' ? 'Planifiée' :
                               record.status === 'En maintenance' ? 'En cours' :
                               record.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => navigate(`/maintenance/${record.id}`)}
                              className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                              Détails
                            </button>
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

      {/* Add Maintenance Record Modal */}
      {showAddModal && (
        <div className="fixed inset-0 overflow-y-auto z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowAddModal(false)}></div>
          <div className={`relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 p-6 ${isDarkMode ? 'text-white' : ''}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Ajouter une Intervention de Maintenance</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-200"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleAddRecord} className="space-y-4">
              {!equipmentId && (
                <div>
                  <label htmlFor="equipment_id" className="block text-sm font-medium mb-1">Équipement</label>
                  <select
                    id="equipment_id"
                    name="equipment_id"
                    value={formData.equipment_id}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">Sélectionner un équipement</option>
                    {allEquipments.map(eq => (
                      <option key={eq.id} value={eq.id}>
                        {eq.designation} ({eq.type} - {eq.serial_number})
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="maintenance_date" className="block text-sm font-medium mb-1">Date de l'intervention</label>
                  <input
                    type="date"
                    id="maintenance_date"
                    name="maintenance_date"
                    value={formData.maintenance_date}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                
                <div>
                  <label htmlFor="maintenance_type" className="block text-sm font-medium mb-1">Type d'intervention</label>
                  <select
                    id="maintenance_type"
                    name="maintenance_type"
                    value={formData.maintenance_type}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="Préventive">Préventive</option>
                    <option value="Corrective">Corrective</option>
                    <option value="Mise à niveau">Mise à niveau</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="form-input"
                  placeholder="Décrivez l'intervention à effectuer..."
                ></textarea>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="status" className="block text-sm font-medium mb-1">Statut</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="Planifiée">Planifiée</option>
                    <option value="En cours">En cours</option>
                    <option value="Terminée">Terminée</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="technician_name" className="block text-sm font-medium mb-1">Technicien</label>
                  <input
                    type="text"
                    id="technician_name"
                    name="technician_name"
                    value={formData.technician_name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Nom du technicien"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="next_maintenance_date" className="block text-sm font-medium mb-1">Date de prochaine maintenance</label>
                  <input
                    type="date"
                    id="next_maintenance_date"
                    name="next_maintenance_date"
                    value={formData.next_maintenance_date}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div>
                  <label htmlFor="cost" className="block text-sm font-medium mb-1">Coût (DH)</label>
                  <input
                    type="number"
                    step="0.01"
                    id="cost"
                    name="cost"
                    value={formData.cost}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="actions_taken" className="block text-sm font-medium mb-1">Actions effectuées</label>
                <textarea
                  id="actions_taken"
                  name="actions_taken"
                  value={formData.actions_taken}
                  onChange={handleChange}
                  rows="2"
                  className="form-input"
                  placeholder="Détaillez les actions à effectuer ou effectuées..."
                ></textarea>
              </div>
              
              <div className="flex justify-end pt-4 space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                  disabled={loading}
                >
                  {loading ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaintenanceHistory; 