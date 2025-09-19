import React, { useEffect } from 'react';
import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from 'react-icons/fa';

/**
 * Composant pour afficher une notification
 * @param {Object} props - Propriétés du composant
 * @param {string} props.id - Identifiant unique de la notification
 * @param {string} props.type - Type de notification (success, error, warning, info)
 * @param {string} props.message - Message à afficher
 * @param {function} props.onClose - Fonction à appeler pour fermer la notification
 * @param {number} props.duration - Durée d'affichage en ms avant disparition automatique
 */
const Notification = ({ id, type = 'info', message, onClose, duration = 5000 }) => {
  // Fermeture automatique après la durée spécifiée
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [id, onClose, duration]);

  // Déterminer l'icône et les couleurs en fonction du type
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          icon: <FaCheckCircle size={20} />,
          bgColor: 'bg-green-100 dark:bg-green-900',
          textColor: 'text-green-800 dark:text-green-200',
          borderColor: 'border-green-500'
        };
      case 'error':
        return {
          icon: <FaTimesCircle size={20} />,
          bgColor: 'bg-red-100 dark:bg-red-900',
          textColor: 'text-red-800 dark:text-red-200',
          borderColor: 'border-red-500'
        };
      case 'warning':
        return {
          icon: <FaExclamationTriangle size={20} />,
          bgColor: 'bg-yellow-100 dark:bg-yellow-900',
          textColor: 'text-yellow-800 dark:text-yellow-200',
          borderColor: 'border-yellow-500'
        };
      case 'info':
      default:
        return {
          icon: <FaInfoCircle size={20} />,
          bgColor: 'bg-blue-100 dark:bg-blue-900',
          textColor: 'text-blue-800 dark:text-blue-200',
          borderColor: 'border-blue-500'
        };
    }
  };

  const { icon, bgColor, textColor, borderColor } = getTypeStyles();

  return (
    <div 
      className={`flex items-center p-4 mb-4 rounded-md shadow-md border-l-4 ${bgColor} ${textColor} ${borderColor} transform transition-all duration-300 ease-in-out animate-slide-in`}
      role="alert"
    >
      <div className="mr-3 flex-shrink-0">
        {icon}
      </div>
      <div className="flex-grow mr-2">{message}</div>
      <button 
        onClick={() => onClose(id)}
        className="ml-auto flex-shrink-0 focus:outline-none"
        aria-label="Fermer"
      >
        <FaTimes size={16} />
      </button>
    </div>
  );
};

export default Notification;
