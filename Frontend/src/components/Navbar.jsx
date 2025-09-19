import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BellIcon,
  SunIcon,
  MoonIcon,
  HomeIcon,
  CubeIcon,
  DocumentPlusIcon,
  ChartBarIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
  BuildingOffice2Icon,
  UserIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline';

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // Refs pour les menus déroulants
  const dataManagementRef = useRef(null);
  const inventoryRef = useRef(null);  
  const user = JSON.parse(localStorage.getItem('user'));
  const location = useLocation();

  // Fermer les menus lors du clic en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isNotificationsOpen && !event.target.closest('.notifications-menu')) {
        setIsNotificationsOpen(false);
      }
      if (isProfileOpen && !event.target.closest('.profile-menu')) {
        setIsProfileOpen(false);
      }
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu-button') && !event.target.closest('.mobile-menu')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationsOpen, isProfileOpen, isMobileMenuOpen]);

  // Navigation items réorganisée avec des groupes
  const mainNavigation = [
    { name: 'Tableau de bord', href: '/dashboard', icon: HomeIcon },
    { 
      name: 'Inventaire', 
      key: 'inventory',
      icon: CubeIcon,
      children: [
        { name: 'Liste des équipements', href: '/inventory', icon: CubeIcon },
        { name: 'Ajouter un équipement', href: '/equipment/new', icon: DocumentPlusIcon },
        { name: 'Maintenances', href: '/maintenance', icon: WrenchScrewdriverIcon },
      ]
    },
    { name: 'Rapports', href: '/reports', icon: ChartBarIcon },
    { 
      name: 'Données de référence', 
      key: 'reference',
      icon: BuildingOffice2Icon,
      children: [
        { name: 'Provenances', href: '/provenances', icon: ShoppingCartIcon },
        { name: 'Fonctionnaires', href: '/fonctionnaires', icon: UserIcon },
        { name: 'Services', href: '/services', icon: BuildingOffice2Icon },
        { name: 'Utilisateurs', href: '/users', icon: UserGroupIcon, adminOnly: true },
      ]
    },
  ];

  // Fermer les menus lors du changement de page
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);
  
  // Gérer l'ouverture des menus déroulants
  const toggleDropdown = (key) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };
  
  // Vérifier si un utilisateur peut accéder à un élément de menu
  const canAccess = (item) => {
    if (item.adminOnly && user?.role !== 'admin') return false;
    if ((item.href === '/reports' || item.href === '/equipment/new' || 
         item.href === '/provenances' || item.href === '/fonctionnaires' || 
         item.href === '/services') && 
        !['admin', 'gestionnaire'].includes(user?.role)) return false;
    return true;
  };

  return (
    <>
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-gray-900/30 fixed top-0 left-0 right-0 z-30 transition-colors duration-300">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center">
              <Link to="/" className="flex items-center group">
                <div className="flex-shrink-0 flex items-center">
                  <svg className="h-8 w-8 text-indigo-600 dark:text-indigo-400 transition-colors duration-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.7 10.7L12 3L4.3 10.7C4.1 10.9 4 11.2 4 11.5V20C4 20.6 4.4 21 5 21H19C19.6 21 20 20.6 20 20V11.5C20 11.2 19.9 10.9 19.7 10.7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 21V15C9 14.4 9.4 14 10 14H14C14.6 14 15 14.4 15 15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 13H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="ml-2 text-lg font-bold text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    <span className="font-extrabold">Inventaire</span>Pro
                  </span>
                </div>
              </Link>
              
              {/* Navigation pour desktop */}
              <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
                {mainNavigation.map((item) => {
                  if (item.children) {
                    // Si l'élément a des enfants, c'est un menu déroulant
                    const hasAccessibleChildren = item.children.some(child => canAccess(child));
                    if (!hasAccessibleChildren) return null;
                    
                    const isActive = activeDropdown === item.key || 
                                     item.children.some(child => location.pathname === child.href);
                    
                    return (
                      <div key={item.key} className="relative" ref={item.key === 'reference' ? dataManagementRef : (item.key === 'inventory' ? inventoryRef : null)}>
                        <button
                          onClick={() => toggleDropdown(item.key)}
                          className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                            isActive
                              ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-300'
                          }`}
                        >
                          <item.icon
                            className={`mr-1.5 h-4 w-4 transition-colors duration-300 ${
                              isActive
                                ? 'text-indigo-500 dark:text-indigo-400'
                                : 'text-gray-400 dark:text-gray-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                          <svg
                            className={`ml-1 h-4 w-4 transition-transform duration-300 ${
                              activeDropdown === item.key ? 'transform rotate-180' : ''
                            }`}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                        
                        {activeDropdown === item.key && (
                          <div className="absolute left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-md shadow-lg dark:shadow-gray-900/70 py-1 z-50 border border-gray-200 dark:border-gray-700">
                            {item.children.filter(child => canAccess(child)).map(child => {
                              const isChildActive = location.pathname === child.href;
                              return (
                                <Link
                                  key={child.name}
                                  to={child.href}
                                  className={`block px-4 py-2 text-sm font-medium transition-all duration-300 ${
                                    isChildActive
                                      ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-300'
                                  }`}
                                >
                                  <div className="flex items-center">
                                    <child.icon
                                      className={`mr-2 h-4 w-4 transition-colors duration-300 ${
                                        isChildActive
                                          ? 'text-indigo-500 dark:text-indigo-400'
                                          : 'text-gray-400 dark:text-gray-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'
                                      }`}
                                      aria-hidden="true"
                                    />
                                    {child.name}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  } else {
                    // Si l'élément n'a pas d'enfants, c'est un lien normal
                    if (!canAccess(item)) return null;
                    
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-300'
                        }`}
                      >
                        <item.icon
                          className={`mr-1.5 h-4 w-4 transition-colors duration-300 ${
                            isActive
                              ? 'text-indigo-500 dark:text-indigo-400'
                              : 'text-gray-400 dark:text-gray-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400'
                          }`}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    );
                  }
                })}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={toggleDarkMode}
                className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-300"
                title={isDarkMode ? "Mode clair" : "Mode sombre"}
              >
                {isDarkMode ? (
                  <SunIcon className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
                ) : (
                  <MoonIcon className="h-5 w-5 transition-transform duration-300 hover:-rotate-12" />
                )}
              </button>

              <div className="relative notifications-menu">
                <button
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-300"
                  title="Notifications"
                >
                  <BellIcon className="h-5 w-5" />
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-800"></span>
                </button>

                {isNotificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-md shadow-lg dark:shadow-gray-900/70 py-1 ring-1 ring-black ring-opacity-5 transition-all duration-300 transform origin-top-right">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        Notifications
                      </h3>
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                      <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          Aucune notification pour le moment
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative profile-menu">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-all duration-300"
                  title="Profil"
                >
                  <img
                    className="h-7 w-7 rounded-full border-2 border-transparent hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300"
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.email || 'User')}&background=6366F1&color=fff`}
                    alt="User"
                  />
                  <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                    {user?.email || 'Utilisateur'}
                  </span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg dark:shadow-gray-900/70 py-1 ring-1 ring-black ring-opacity-5 transition-all duration-300 transform origin-top-right">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                        {user?.email || 'Utilisateur'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user?.role === 'admin' ? 'Administrateur' : 
                          user?.role === 'gestionnaire' ? 'Gestionnaire' : 
                          user?.role === 'service_metier' ? 'Service métier' : 
                          'Rôle non défini'}
                      </p>
                    </div>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors duration-200"
                    >
                      Mon profil
                    </Link>
                    <Link
                      to="/auth"
                      onClick={() => localStorage.removeItem('user')}
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors duration-200"
                    >
                      Déconnexion
                    </Link>
                  </div>
                )}
              </div>

              {/* Bouton menu mobile */}
              <button
                className="md:hidden p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none mobile-menu-button transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                title="Menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 bottom-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm z-20 mobile-menu transition-all duration-300 transform">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {mainNavigation.map((item) => {
              if (item.children) {
                // Menu déroulant pour mobile
                const hasAccessibleChildren = item.children.some(child => canAccess(child));
                if (!hasAccessibleChildren) return null;
                
                const isActive = activeDropdown === item.key || 
                               item.children.some(child => location.pathname === child.href);
                
                return (
                  <div key={item.key} className="space-y-1 mb-2">
                    <button
                      onClick={() => toggleDropdown(item.key)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <item.icon
                          className={`mr-3 h-5 w-5 transition-colors duration-300 ${
                            isActive
                              ? 'text-indigo-500 dark:text-indigo-400'
                              : 'text-gray-400 dark:text-gray-400'
                          }`}
                          aria-hidden="true"
                        />
                        {item.name}
                      </div>
                      <svg
                        className={`h-5 w-5 transition-transform duration-300 ${
                          activeDropdown === item.key ? 'transform rotate-180' : ''
                        }`}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    {activeDropdown === item.key && (
                      <div className="pl-8 space-y-1 border-l-2 border-indigo-100 dark:border-gray-700 ml-3 mt-1">
                        {item.children.filter(child => canAccess(child)).map(child => {
                          const isChildActive = location.pathname === child.href;
                          return (
                            <Link
                              key={child.name}
                              to={child.href}
                              className={`block px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                                isChildActive
                                  ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/30 hover:text-indigo-600 dark:hover:text-indigo-300'
                              }`}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              <div className="flex items-center">
                                <child.icon
                                  className={`mr-2 h-4 w-4 transition-colors duration-300 ${
                                    isChildActive
                                      ? 'text-indigo-500 dark:text-indigo-400'
                                      : 'text-gray-400 dark:text-gray-400'
                                  }`}
                                  aria-hidden="true"
                                />
                                {child.name}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              } else {
                // Lien normal pour mobile
                if (!canAccess(item)) return null;
                
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-3 py-2 text-base font-medium rounded-md transition-all duration-300 ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-indigo-600 dark:hover:text-indigo-300'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <item.icon
                      className={`mr-3 h-5 w-5 transition-colors duration-300 ${
                        isActive
                          ? 'text-indigo-500 dark:text-indigo-400'
                          : 'text-gray-400 dark:text-gray-400'
                      }`}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                );
              }
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar; 