import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ActionButtons, AddButton } from '../components/ActionButtons';
import { useNotification } from '../contexts/NotificationContext';

const Provenances = ({ isDarkMode }) => {
  const [provenances, setProvenances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Utiliser le hook de notification
  const { notifySuccess, notifyError, notifyInfo } = useNotification();
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    reference: '',
    date: '',
    details: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Charger les données des provenances
  const loadProvenances = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/provenances', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setProvenances(response.data);
      setError(null);
    } catch (error) {
      console.error('Erreur lors du chargement des provenances:', error);
      setError('Impossible de charger les données. Veuillez réessayer plus tard.');
      notifyError('Erreur lors du chargement des provenances.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Charger les données au chargement du composant
  useEffect(() => {
    loadProvenances();
  }, [loadProvenances]);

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
    if (!formData.name.trim()) {
      errors.name = 'Le nom est requis';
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
        await axios.put(`/api/provenances/${editingId}`, formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      } else {
        // Création
        await axios.post('/api/provenances', formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      }
      
      // Réinitialiser le formulaire et recharger les données
      resetForm();
      loadProvenances();
      
      // Afficher une notification de succès
      if (editingId) {
        notifySuccess(`La provenance "${formData.name}" a été mise à jour avec succès.`);
      } else {
        notifySuccess(`La provenance "${formData.name}" a été ajoutée avec succès.`);
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      
      if (error.response && error.response.data && error.response.data.errors) {
        setFormErrors(error.response.data.errors);
        notifyError('Erreur de validation. Veuillez vérifier les champs du formulaire.');
      } else {
        setError('Une erreur est survenue lors de l\'enregistrement. Veuillez réessayer.');
        notifyError('Erreur lors de l\'enregistrement de la provenance.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Éditer une provenance
  const handleEdit = (provenance) => {
    setFormData({
      name: provenance.name,
      reference: provenance.reference || '',
      date: provenance.date || '',
      details: provenance.details || ''
    });
    setEditingId(provenance.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Supprimer une provenance
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette provenance ?')) {
      return;
    }
    
    // Informer l'utilisateur que la suppression est en cours
    notifyInfo('Suppression en cours...');
    
    try {
      setLoading(true);
      await axios.delete(`/api/provenances/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      loadProvenances();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setError('Impossible de supprimer cette provenance. Elle est peut-être utilisée par des équipements.');
      notifyError('Impossible de supprimer cette provenance. Elle est peut-être utilisée par des équipements.');
    } finally {
      setLoading(false);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      name: '',
      reference: '',
      date: '',
      details: ''
    });
    setFormErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des Provenances
        </h1>
        
        {!showForm && (
          <AddButton onClick={() => setShowForm(true)} label="Ajouter une Provenance" />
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
              {editingId ? 'Modifier la Provenance' : 'Nouvelle Provenance'}
            </h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nom de la Provenance *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${formErrors.name ? 'border-red-500' : ''}`}
                    placeholder="Ex: Marché, Bon de commande, Don..."
                  />
                  {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                </div>
                
                <div>
                  <label htmlFor="reference" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Référence
                  </label>
                  <input
                    type="text"
                    id="reference"
                    name="reference"
                    value={formData.reference}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Numéro ou référence du document"
                  />
                </div>
                
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="details" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Détails
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    className="form-input"
                    rows="3"
                    placeholder="Informations complémentaires..."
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
          <h2 className="font-medium">Liste des Provenances</h2>
        </div>
        <div className="card-body">
          {loading && !provenances.length ? (
            <div className="flex justify-center p-6">
              <div className="spinner"></div>
            </div>
          ) : provenances.length === 0 ? (
            <div className="text-center py-4 text-gray-500 dark:text-gray-400">
              Aucune provenance trouvée. Commencez par en ajouter une.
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
                      Référence
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {provenances.map((provenance) => (
                    <tr key={provenance.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                        {provenance.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {provenance.reference || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {provenance.date ? new Date(provenance.date).toLocaleDateString() : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end">
                          <ActionButtons 
                            item={provenance}
                            onEdit={handleEdit}
                            onDelete={() => handleDelete(provenance.id)}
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

export default Provenances;
