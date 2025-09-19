import React from 'react';
import { FaEdit, FaTrashAlt, FaPlus, FaEye } from 'react-icons/fa';

/**
 * Composant boutons d'action réutilisable avec icônes
 * Utilisé pour les actions d'édition, suppression, ajout et visualisation
 */
export const ActionButtons = ({ 
  onEdit, 
  onDelete, 
  onView,
  item,
  disableEdit = false,
  disableDelete = false,
  disableView = false,
  confirmDelete = true
}) => {
  
  // Gestion de la confirmation de suppression
  const handleDelete = () => {
    if (confirmDelete) {
      if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
        onDelete(item);
      }
    } else {
      onDelete(item);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      {onView && !disableView && (
        <button
          title="Voir les détails"
          onClick={() => onView(item)}
          className="p-1 text-blue-600 hover:text-blue-800 transition-colors duration-200"
        >
          <FaEye size={18} />
        </button>
      )}
      
      {onEdit && !disableEdit && (
        <button
          title="Modifier"
          onClick={() => onEdit(item)}
          className="p-1 text-amber-600 hover:text-amber-800 transition-colors duration-200"
        >
          <FaEdit size={18} />
        </button>
      )}
      
      {onDelete && !disableDelete && (
        <button
          title="Supprimer"
          onClick={handleDelete}
          className="p-1 text-red-600 hover:text-red-800 transition-colors duration-200"
        >
          <FaTrashAlt size={18} />
        </button>
      )}
    </div>
  );
};

/**
 * Bouton d'ajout avec icône plus
 */
export const AddButton = ({ onClick, label = "Ajouter" }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
    >
      <FaPlus className="mr-2" />
      {label}
    </button>
  );
};
