import React from 'react';
import Notification from './Notification';

/**
 * Conteneur pour afficher et gérer plusieurs notifications
 * @param {Object} props - Propriétés du composant
 * @param {Array} props.notifications - Liste des notifications à afficher
 * @param {function} props.removeNotification - Fonction pour supprimer une notification
 */
const NotificationContainer = ({ notifications, removeNotification }) => {
  return (
    <div className="fixed top-20 right-4 z-50 max-w-md w-full space-y-2 pointer-events-none">
      <div className="flex flex-col items-end space-y-2">
        {notifications.map((notification) => (
          <div key={notification.id} className="pointer-events-auto w-full max-w-sm">
            <Notification
              id={notification.id}
              type={notification.type}
              message={notification.message}
              onClose={removeNotification}
              duration={notification.duration}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationContainer;
