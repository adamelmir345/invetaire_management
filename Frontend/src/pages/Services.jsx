import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ActionButtons, AddButton } from '../components/ActionButtons';
import { useNotification } from '../contexts/NotificationContext';

const Services = ({ isDarkMode }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Utiliser les notifications
  const { notifySuccess, notifyError, notifyWarning, notifyInfo } = useNotification();
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    code: '',
    responsable: '',
    description: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Charger les données des services
  const loadServices = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/services', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setServices(response.data);
      setError(null);
    } catch (error) {
      console.error('Erreur lors du chargement des services:', error);
      setError('Impossible de charger les données. Veuillez réessayer plus tard.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Charger les données au chargement du composant
  useEffect(() => {
    loadServices();
  }, [loadServices]);

  // Gérer les changements dans le formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer les erreurs lors de la modification
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Valider le formulaire
  const validateForm = () => {
    const errors = {};
    if (!formData.nom.trim()) {
      errors.nom = 'Le nom du service est requis';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      setLoading(true);
      
      if (editingId) {
        // Mise à jour
        await axios.put(`/api/services/${editingId}`, formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      } else {
        // Création
        await axios.post('/api/services', formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      }
      
      // Réinitialiser le formulaire et recharger les données
      resetForm();
      loadServices();
      
      // Afficher une notification de succès
      if (editingId) {
        notifySuccess(`Le service "${formData.nom}" a été mis à jour avec succès.`);
      } else {
        notifySuccess(`Le service "${formData.nom}" a été ajouté avec succès.`);
      }
      
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      
      if (error.response && error.response.data && error.response.data.errors) {
        setFormErrors(error.response.data.errors);
        notifyError('Erreur de validation. Veuillez vérifier les champs du formulaire.');
      } else {
        setError('Une erreur est survenue lors de l\'enregistrement. Veuillez réessayer.');
        notifyError('Erreur lors de l\'enregistrement du service.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Éditer un service
  const handleEdit = (service) => {
    setFormData({
      nom: service.nom,
      code: service.code || '',
      responsable: service.responsable || '',
      description: service.description || ''
    });
    setEditingId(service.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Supprimer un service
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      return;
    }
    
    // Informer l'utilisateur que la suppression est en cours
    notifyInfo('Suppression en cours...');
    
    try {
      setLoading(true);
      await axios.delete(`/api/services/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      loadServices();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setError('Impossible de supprimer ce service. Il est peut-être associé à des équipements.');
      notifyError('Impossible de supprimer ce service. Il est peut-être associé à des équipements.');
    } finally {
      setLoading(false);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      nom: '',
      code: '',
      responsable: '',
      description: ''
    });
    setFormErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des Services
        </h1>
        
        {!showForm && (
          <AddButton onClick={() => setShowForm(true)} label="Ajouter un Service" />
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {showForm && (
        <div className="card mb-6">
          <div className="card-header">
            <h2 className="font-medium">
              {editingId ? 'Modifier le Service' : 'Nouveau Service'}
            </h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nom du Service *
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className={`form-input ${formErrors.nom ? 'border-red-500' : ''}`}
                    placeholder="Nom du service"
                  />
                  {formErrors.nom && <p className="text-red-500 text-xs mt-1">{formErrors.nom}</p>}
                </div>
                
                <div>
                  <label htmlFor="code" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Code
                  </label>
                  <input
                    type="text"
                    id="code"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Code du service"
                  />
                </div>
                
                <div>
                  <label htmlFor="responsable" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Responsable
                  </label>
                  <input
                    type="text"
                    id="responsable"
                    name="responsable"
                    value={formData.responsable}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Nom du responsable"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-input"
                    rows="3"
                    placeholder="Description du service..."
                  ></textarea>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn btn-secondary"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Chargement...' : editingId ? 'Mettre à jour' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2 className="font-medium">Liste des Services</h2>
        </div>
        <div className="card-body">
          {loading && !services.length ? (
            <div className="flex justify-center p-6">
              <div className="spinner"></div>
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-4 text-gray-500 dark:text-gray-400">
              Aucun service trouvé. Commencez par en ajouter un.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Nom
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Code
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Responsable
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {services.map((service) => (
                    <tr key={service.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                        {service.nom}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {service.code || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {service.responsable || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end">
                          <ActionButtons
                            item={service}
                            onEdit={handleEdit}
                            onDelete={() => handleDelete(service.id)}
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
  );
};

export default Services;
