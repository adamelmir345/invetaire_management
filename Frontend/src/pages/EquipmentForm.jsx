import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';

const EquipmentForm = ({ isDarkMode, viewOnly }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    designation: '',
    type: '',
    brand: '',
    model: '',
    serial_number: '',
    inventory_number: '',
    purchase_date: '',
    status: 'En service',
    notes: '',
    provenance_id: '',
    fonctionnaire_id: '',
    service_id: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  // États pour les données de référence
  const [provenances, setProvenances] = useState([]);
  const [fonctionnaires, setFonctionnaires] = useState([]);
  const [services, setServices] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  // Charger les données de référence (provenances, fonctionnaires, services)
  useEffect(() => {
    const fetchReferenceData = async () => {
      setDataLoading(true);
      try {
        const [provenancesRes, fonctionnairesRes, servicesRes] = await Promise.all([
          api.get('/provenances'),
          api.get('/fonctionnaires'),
          api.get('/services')
        ]);
        
        setProvenances(provenancesRes.data);
        setFonctionnaires(fonctionnairesRes.data);
        setServices(servicesRes.data);
      } catch (error) {
        console.error('Error loading reference data:', error);
        setErrors(prev => ({
          ...prev,
          api: 'Failed to load reference data. Some features may be limited.'
        }));
      } finally {
        setDataLoading(false);
      }
    };
    
    fetchReferenceData();
  }, []);

  // Fetch equipment data for edit mode
  useEffect(() => {
    if (isEditMode) {
      const fetchEquipment = async () => {
        try {
          setLoading(true);
          const response = await api.get(`/equipments/${id}`);
          setFormData(response.data);
        } catch (error) {
          console.error('Error fetching equipment:', error);
          
          if (error.response && error.response.status === 401) {
            setErrors({ auth: 'Authentication required. Please login.' });
          } else {
            setErrors({ api: 'Failed to load equipment data. Please try again later.' });
          }
        } finally {
          setLoading(false);
        }
      };
      
      fetchEquipment();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user modifies field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.designation) newErrors.designation = 'Le nom est requis';
    if (!formData.serial_number) newErrors.serial_number = 'Le numéro de série est requis';
    if (!formData.type) newErrors.type = 'Le type est requis';
    if (!formData.status) newErrors.status = 'Le statut est requis';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        // Format data for API
        const apiData = {
          ...formData,
          purchase_date: formData.purchase_date || null
        };
        
        if (isEditMode) {
          await api.put(`/equipments/${id}`, apiData);
        } else {
          await api.post('/equipments', apiData);
        }
        navigate('/inventory');
      } catch (error) {
        console.error('Error saving equipment:', error);
        
        if (error.response) {
          // Handle different error responses
          if (error.response.status === 401) {
            setErrors({ auth: 'Authentication required. Please login.' });
          } else if (error.response.status === 422) {
            // Validation errors from Laravel
            const validationErrors = error.response.data.errors;
            const formattedErrors = {};
            
            Object.keys(validationErrors).forEach(field => {
              formattedErrors[field] = validationErrors[field][0];
            });
            
            setErrors({
              ...formattedErrors,
              api: 'Please fix the validation errors below.'
            });
          } else {
            setErrors({ api: 'Error saving equipment. Please try again later.' });
          }
        } else {
          setErrors({ api: 'Network error. Please check your connection.' });
        }
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {viewOnly ? 'Détails de l\'équipement' : isEditMode ? 'Modifier un Équipement' : 'Ajouter un Nouvel Équipement'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {viewOnly ? 'Visualisation des informations de l\'équipement' : isEditMode ? 'Modifiez les informations de l\'équipement' : 'Remplissez les informations du nouvel équipement'}
        </p>
      </div>

      {errors.api && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errors.api}
        </div>
      )}
      
      {errors.auth && (
        <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
          {errors.auth}
        </div>
      )}

      <div className="card">
        <div className="card-body">
          {loading ? (
            <div className="flex justify-center p-6">
              <div className="spinner"></div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="designation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Désignation de l'équipement
                  </label>
                  <input
                    type="text"
                    name="designation"
                    id="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className={errors.designation ? 'border-red-500' : ''}
                    placeholder="Nom de l'équipement"
                    disabled={viewOnly}
                  />
                  {errors.designation && <p className="mt-2 text-sm text-red-600">{errors.designation}</p>}
                </div>

                <div>
                  <label htmlFor="serial_number" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Numéro de série
                  </label>
                  <input
                    type="text"
                    name="serial_number"
                    id="serial_number"
                    value={formData.serial_number}
                    onChange={handleChange}
                    className={errors.serial_number ? 'border-red-500' : ''}
                    placeholder="Numéro de série unique"
                    disabled={viewOnly}
                  />
                  {errors.serial_number && <p className="mt-2 text-sm text-red-600">{errors.serial_number}</p>}
                </div>

                <div>
                  <label htmlFor="inventory_number" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Numéro d'inventaire
                  </label>
                  <input
                    type="text"
                    name="inventory_number"
                    id="inventory_number"
                    value={formData.inventory_number || ''}
                    onChange={handleChange}
                    placeholder="Numéro d'inventaire"
                    disabled={viewOnly}
                  />
                </div>

                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type d'équipement
                  </label>
                  <select
                    name="type"
                    id="type"
                    value={formData.type}
                    onChange={handleChange}
                    className={errors.type ? 'border-red-500' : ''}
                    disabled={viewOnly}
                  >
                    <option value="">Sélectionner un type</option>
                    <option value="ordinateur">Ordinateur</option>
                    <option value="imprimante">Imprimante</option>
                    <option value="serveur">Serveur</option>
                    <option value="réseau">Équipement réseau</option>
                  </select>
                  {errors.type && <p className="mt-2 text-sm text-red-600">{errors.type}</p>}
                </div>

                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Statut
                  </label>
                  <select
                    name="status"
                    id="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={errors.status ? 'border-red-500' : ''}
                    disabled={viewOnly}
                  >
                    <option value="En service">En service</option>
                    <option value="En maintenance">En maintenance</option>
                    <option value="Hors service">Hors service</option>
                  </select>
                  {errors.status && <p className="mt-2 text-sm text-red-600">{errors.status}</p>}
                </div>
                
                <div>
                  <label htmlFor="provenance_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Provenance
                  </label>
                  <select
                    name="provenance_id"
                    id="provenance_id"
                    value={formData.provenance_id || ''}
                    onChange={handleChange}
                    className={errors.provenance_id ? 'border-red-500' : ''}
                    disabled={viewOnly || dataLoading}
                  >
                    <option value="">Sélectionner une provenance</option>
                    {provenances.map(provenance => (
                      <option key={provenance.id} value={provenance.id}>
                        {provenance.name} {provenance.reference ? `(${provenance.reference})` : ''}
                      </option>
                    ))}
                  </select>
                  {errors.provenance_id && <p className="mt-2 text-sm text-red-600">{errors.provenance_id}</p>}
                </div>

                <div>
                  <label htmlFor="brand" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Marque
                  </label>
                  <input
                    type="text"
                    name="brand"
                    id="brand"
                    value={formData.brand || ''}
                    onChange={handleChange}
                    placeholder="Marque de l'équipement"
                    disabled={viewOnly}
                  />
                </div>

                <div>
                  <label htmlFor="model" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Modèle
                  </label>
                  <input
                    type="text"
                    name="model"
                    id="model"
                    value={formData.model || ''}
                    onChange={handleChange}
                    placeholder="Modèle de l'équipement"
                    disabled={viewOnly}
                  />
                </div>

                <div>
                  <label htmlFor="purchase_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date d'achat
                  </label>
                  <input
                    type="date"
                    name="purchase_date"
                    id="purchase_date"
                    value={formData.purchase_date || ''}
                    onChange={handleChange}
                    disabled={viewOnly}
                  />
                </div>
                
                <div>
                  <label htmlFor="fonctionnaire_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Fonctionnaire responsable
                  </label>
                  <select
                    name="fonctionnaire_id"
                    id="fonctionnaire_id"
                    value={formData.fonctionnaire_id || ''}
                    onChange={handleChange}
                    className={errors.fonctionnaire_id ? 'border-red-500' : ''}
                    disabled={viewOnly || dataLoading}
                  >
                    <option value="">Sélectionner un fonctionnaire</option>
                    {fonctionnaires.map(fonctionnaire => (
                      <option key={fonctionnaire.id} value={fonctionnaire.id}>
                        {fonctionnaire.prenom} {fonctionnaire.nom} {fonctionnaire.matricule ? `(${fonctionnaire.matricule})` : ''}
                      </option>
                    ))}
                  </select>
                  {errors.fonctionnaire_id && <p className="mt-2 text-sm text-red-600">{errors.fonctionnaire_id}</p>}
                </div>
                
                <div>
                  <label htmlFor="service_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Service
                  </label>
                  <select
                    name="service_id"
                    id="service_id"
                    value={formData.service_id || ''}
                    onChange={handleChange}
                    className={errors.service_id ? 'border-red-500' : ''}
                    disabled={viewOnly || dataLoading}
                  >
                    <option value="">Sélectionner un service</option>
                    {services.map(service => (
                      <option key={service.id} value={service.id}>
                        {service.nom} {service.code ? `(${service.code})` : ''}
                      </option>
                    ))}
                  </select>
                  {errors.service_id && <p className="mt-2 text-sm text-red-600">{errors.service_id}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    id="notes"
                    rows={3}
                    value={formData.notes || ''}
                    onChange={handleChange}
                    placeholder="Informations complémentaires..."
                    disabled={viewOnly}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/inventory')}
                  className="btn btn-secondary"
                >
                  {viewOnly ? 'Retour' : 'Annuler'}
                </button>
                {viewOnly && (
                  <Link
                    to={`/equipment/${id}/maintenance`}
                    className="btn btn-primary"
                  >
                    Historique des maintenances
                  </Link>
                )}
                {!viewOnly && (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Chargement...' : isEditMode ? 'Mettre à jour' : 'Enregistrer'}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EquipmentForm; 