import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ActionButtons, AddButton } from '../components/ActionButtons';
import { useNotification } from '../contexts/NotificationContext';

const Fonctionnaires = ({ isDarkMode }) => {
  const [fonctionnaires, setFonctionnaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Utiliser les notifications
  const { notifySuccess, notifyError, notifyWarning, notifyInfo } = useNotification();
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    matricule: '',
    email: '',
    telephone: '',
    poste: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Charger les données des fonctionnaires
  const loadFonctionnaires = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/fonctionnaires', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setFonctionnaires(response.data);
      setError(null);
    } catch (error) {
      console.error('Erreur lors du chargement des fonctionnaires:', error);
      setError('Impossible de charger les données. Veuillez réessayer plus tard.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Charger les données au chargement du composant
  useEffect(() => {
    loadFonctionnaires();
  }, [loadFonctionnaires]);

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
      errors.nom = 'Le nom est requis';
    }
    if (!formData.prenom.trim()) {
      errors.prenom = 'Le prénom est requis';
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Format d\'email invalide';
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
        await axios.put(`/api/fonctionnaires/${editingId}`, formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      } else {
        // Création
        await axios.post('/api/fonctionnaires', formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      }
      
      // Réinitialiser le formulaire et recharger les données
      resetForm();
      loadFonctionnaires();
      
      // Afficher une notification de succès
      if (editingId) {
        notifySuccess(`Le fonctionnaire "${formData.prenom} ${formData.nom}" a été mis à jour avec succès.`);
      } else {
        notifySuccess(`Le fonctionnaire "${formData.prenom} ${formData.nom}" a été ajouté avec succès.`);
      }
      
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      
      if (error.response && error.response.data && error.response.data.errors) {
        setFormErrors(error.response.data.errors);
        notifyError('Erreur de validation. Veuillez vérifier les champs du formulaire.');
      } else {
        setError('Une erreur est survenue lors de l\'enregistrement. Veuillez réessayer.');
        notifyError('Erreur lors de l\'enregistrement du fonctionnaire.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Éditer un fonctionnaire
  const handleEdit = (fonctionnaire) => {
    setFormData({
      nom: fonctionnaire.nom,
      prenom: fonctionnaire.prenom,
      matricule: fonctionnaire.matricule || '',
      email: fonctionnaire.email || '',
      telephone: fonctionnaire.telephone || '',
      poste: fonctionnaire.poste || ''
    });
    setEditingId(fonctionnaire.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Supprimer un fonctionnaire
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce fonctionnaire ?')) {
      return;
    }
    
    // Informer l'utilisateur que la suppression est en cours
    notifyInfo('Suppression en cours...');
    
    try {
      setLoading(true);
      await axios.delete(`/api/fonctionnaires/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      loadFonctionnaires();
      notifySuccess('Le fonctionnaire a été supprimé avec succès.');
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      setError('Impossible de supprimer ce fonctionnaire. Il est peut-être associé à des équipements.');
      notifyError('Impossible de supprimer ce fonctionnaire. Il est peut-être associé à des équipements.');
    } finally {
      setLoading(false);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      matricule: '',
      email: '',
      telephone: '',
      poste: ''
    });
    setFormErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des Fonctionnaires
        </h1>
        
        {!showForm && (
          <AddButton onClick={() => setShowForm(true)} label="Ajouter un Fonctionnaire" />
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
              {editingId ? 'Modifier le Fonctionnaire' : 'Nouveau Fonctionnaire'}
            </h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    className={`form-input ${formErrors.prenom ? 'border-red-500' : ''}`}
                    placeholder="Prénom"
                  />
                  {formErrors.prenom && <p className="text-red-500 text-xs mt-1">{formErrors.prenom}</p>}
                </div>
                
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className={`form-input ${formErrors.nom ? 'border-red-500' : ''}`}
                    placeholder="Nom"
                  />
                  {formErrors.nom && <p className="text-red-500 text-xs mt-1">{formErrors.nom}</p>}
                </div>
                
                <div>
                  <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Matricule
                  </label>
                  <input
                    type="text"
                    id="matricule"
                    name="matricule"
                    value={formData.matricule}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Numéro matricule"
                  />
                </div>
                
                <div>
                  <label htmlFor="poste" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Poste / Fonction
                  </label>
                  <input
                    type="text"
                    id="poste"
                    name="poste"
                    value={formData.poste}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Poste ou fonction occupée"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${formErrors.email ? 'border-red-500' : ''}`}
                    placeholder="Email professionnel"
                  />
                  {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                </div>
                
                <div>
                  <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Numéro de téléphone"
                  />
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
          <h2 className="font-medium">Liste des Fonctionnaires</h2>
        </div>
        <div className="card-body">
          {loading && !fonctionnaires.length ? (
            <div className="flex justify-center p-6">
              <div className="spinner"></div>
            </div>
          ) : fonctionnaires.length === 0 ? (
            <div className="text-center py-4 text-gray-500 dark:text-gray-400">
              Aucun fonctionnaire trouvé. Commencez par en ajouter un.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Nom et Prénom
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Matricule
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Poste
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {fonctionnaires.map((fonctionnaire) => (
                    <tr key={fonctionnaire.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">
                        {fonctionnaire.prenom} {fonctionnaire.nom}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {fonctionnaire.matricule || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {fonctionnaire.poste || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                        {fonctionnaire.email && <div>{fonctionnaire.email}</div>}
                        {fonctionnaire.telephone && <div>{fonctionnaire.telephone}</div>}
                        {!fonctionnaire.email && !fonctionnaire.telephone && '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end">
                          <ActionButtons
                            item={fonctionnaire}
                            onEdit={handleEdit}
                            onDelete={() => handleDelete(fonctionnaire.id)}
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

export default Fonctionnaires;
