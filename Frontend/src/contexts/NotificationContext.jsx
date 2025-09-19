import React, { createContext, useState, useContext, useCallback } from 'react';

// Création du contexte
const NotificationContext = createContext();

/**
 * Fournisseur du contexte de notifications pour l'application
 */
export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  // Ajouter une nouvelle notification
  const addNotification = useCallback((message, type = 'info', duration = 5000) => {
    const id = Date.now().toString(); // Utiliser timestamp comme id
    setNotifications(prev => [...prev, { id, message, type, duration }]);
    return id;
  }, []);

  // Supprimer une notification
  const removeNotification = useCallback(id => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  // Raccourcis pour différents types de notifications
  const notifySuccess = useCallback((message, duration) => {
    return addNotification(message, 'success', duration);
  }, [addNotification]);

  const notifyError = useCallback((message, duration) => {
    return addNotification(message, 'error', duration);
  }, [addNotification]);

  const notifyWarning = useCallback((message, duration) => {
    return addNotification(message, 'warning', duration);
  }, [addNotification]);

  const notifyInfo = useCallback((message, duration) => {
    return addNotification(message, 'info', duration);
  }, [addNotification]);

  // Supprimer toutes les notifications
  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const value = {
    notifications,
    addNotification,
    removeNotification,
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo,
    clearNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// Hook personnalisé pour utiliser le contexte de notifications
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification doit être utilisé dans un NotificationProvider');
  }
  return context;
};

export default NotificationContext;
