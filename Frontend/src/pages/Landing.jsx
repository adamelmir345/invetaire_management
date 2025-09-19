import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  // Fonction pour faire défiler vers la section des fonctionnalités principales
  const scrollToFeatures = (e) => {
    e.preventDefault();
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <svg className="h-8 w-8 text-indigo-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.7 10.7L12 3L4.3 10.7C4.1 10.9 4 11.2 4 11.5V20C4 20.6 4.4 21 5 21H19C19.6 21 20 20.6 20 20V11.5C20 11.2 19.9 10.9 19.7 10.7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 21V15C9 14.4 9.4 14 10 14H14C14.6 14 15 14.4 15 15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 13H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="ml-2 text-xl font-bold text-gray-900">
              <span className="font-extrabold">Inventaire</span>Pro
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#features-section" onClick={scrollToFeatures} className="text-gray-700 hover:text-gray-900 font-medium">
              Documentation
            </a>
            <Link to="/auth" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-300">
              Connexion
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Gestion de l'Inventaire du Matériel Informatique et Technique
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Une solution centralisée pour gérer efficacement votre parc informatique et technique, suivre les équipements et générer des rapports détaillés.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/auth" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium text-center transition-colors duration-300">
                Essayer maintenant
              </Link>
              <a href="#features-section" onClick={scrollToFeatures} className="border border-gray-300 hover:border-gray-400 bg-white text-gray-700 hover:text-gray-900 px-6 py-3 rounded-md font-medium text-center transition-colors duration-300">
                En savoir plus
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0">
            <div className="relative">
              {/* Dashboard preview */}
              <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200">
                <div className="bg-gray-50 p-4 flex items-center justify-between border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Tableau de bord</h2>
                  <div className="flex space-x-2">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-blue-600">Total Équipements</div>
                    <div className="text-2xl font-bold text-gray-900">1,248</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-sm text-green-600">Disponibles</div>
                    <div className="text-2xl font-bold text-gray-900">964</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-sm text-yellow-600">En réparation</div>
                    <div className="text-2xl font-bold text-gray-900">57</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-sm text-red-600">Hors service</div>
                    <div className="text-2xl font-bold text-gray-900">32</div>
                  </div>
                </div>
                <div className="border-t border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-medium text-gray-700">Dernières activités</h3>
                    <span className="text-xs text-indigo-600 hover:text-indigo-700 cursor-pointer">Voir tout</span>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="h-2 w-2 mt-1.5 rounded-full bg-green-500 mr-2"></span>
                      <span className="text-sm text-gray-600">Ajout de 5 ordinateurs portables</span>
                    </li>
                    <li className="flex items-start">
                      <span className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 mr-2"></span>
                      <span className="text-sm text-gray-600">Affectation d'imprimante au service RH</span>
                    </li>
                    <li className="flex items-start">
                      <span className="h-2 w-2 mt-1.5 rounded-full bg-yellow-500 mr-2"></span>
                      <span className="text-sm text-gray-600">Serveur en maintenance</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section id="features-section" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Fonctionnalités principales</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Notre application offre une solution complète pour la gestion de votre inventaire informatique et technique.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gestion des équipements</h3>
              <p className="text-gray-600">
                Ajoutez et gérez facilement tous vos équipements avec leurs caractéristiques détaillées (désignation, marque, modèle, numéro de série).
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Suivi des mouvements</h3>
              <p className="text-gray-600">
                Suivez l'affectation, les prêts, les réparations et les mises hors service de chaque équipement en temps réel.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Recherche avancée</h3>
              <p className="text-gray-600">
                Retrouvez rapidement n'importe quel équipement grâce à notre système de recherche multi-critères performant.
              </p>
            </div>
            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rapports et statistiques</h3>
              <p className="text-gray-600">
                Générez des rapports détaillés sur l'état de votre parc informatique pour une meilleure prise de décision.
              </p>
            </div>
            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sécurité et accès</h3>
              <p className="text-gray-600">
                Gérez les utilisateurs et leurs droits d'accès avec un système d'authentification sécurisé et une journalisation des actions.
              </p>
            </div>
            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-all duration-300 hover:bg-indigo-50 hover:shadow-lg">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Multi-plateforme</h3>
              <p className="text-gray-600">
                Accédez à l'application depuis n'importe quel appareil grâce à notre interface responsive (téléphone, tablette, ordinateur).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard preview section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Découvrez notre interface</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Une interface intuitive et moderne pour une gestion efficace de votre inventaire
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 max-w-4xl mx-auto">
            <div className="border-b border-gray-200">
              <div className="flex space-x-8 px-6 py-4">
                <button className="text-indigo-600 border-b-2 border-indigo-600 pb-4 px-1 font-medium">Dashboard</button>
                <button className="text-gray-500 hover:text-gray-700 px-1 font-medium">Inventory</button>
                <button className="text-gray-500 hover:text-gray-700 px-1 font-medium">Search</button>
                <button className="text-gray-500 hover:text-gray-700 px-1 font-medium">Reports</button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-600">Total Équipements</div>
                  <div className="text-2xl font-bold text-gray-900">1,248</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-green-600">Disponibles</div>
                  <div className="text-2xl font-bold text-gray-900">964</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-sm text-yellow-600">En réparation</div>
                  <div className="text-2xl font-bold text-gray-900">57</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-sm text-red-600">Hors service</div>
                  <div className="text-2xl font-bold text-gray-900">32</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Répartition par catégorie</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Ordinateurs (45%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Périphériques (25%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Réseau (15%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Téléphonie (10%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600">Autres (5%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Alertes récentes</h3>
                    <span className="text-xs text-indigo-600 hover:text-indigo-700 cursor-pointer">Voir tout</span>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-red-50 p-3 rounded-md">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-red-800">5 serveurs en fin de garantie</p>
                          <p className="text-xs text-red-700 mt-1">Il y a 2 heures</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-md">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <svg className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-yellow-800">Stock faible de cartouches d'encre</p>
                          <p className="text-xs text-yellow-700 mt-1">Il y a 1 jour</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-md">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-blue-800">Maintenance planifiée réseau</p>
                          <p className="text-xs text-blue-700 mt-1">Dans 3 jours</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à optimiser la gestion de votre parc informatique ?</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Centralisez votre inventaire, suivez vos équipements et prenez des décisions éclairées grâce à notre solution complète.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/auth" className="bg-white text-indigo-600 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-colors duration-300">
              Demander une démo
            </Link>
            <Link to="/auth" className="bg-indigo-700 text-white hover:bg-indigo-800 px-6 py-3 rounded-md font-medium transition-colors duration-300">
              Commencer maintenant
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <svg className="h-8 w-8 text-indigo-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.7 10.7L12 3L4.3 10.7C4.1 10.9 4 11.2 4 11.5V20C4 20.6 4.4 21 5 21H19C19.6 21 20 20.6 20 20V11.5C20 11.2 19.9 10.9 19.7 10.7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 21V15C9 14.4 9.4 14 10 14H14C14.6 14 15 14.4 15 15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 13H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="ml-2 text-lg font-bold text-white">
                  <span className="font-extrabold">Inventaire</span>Pro
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Solution complète de gestion de l'inventaire du matériel informatique et technique pour les administrations.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Produit</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Fonctionnalités</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Tarifs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Témoignages</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Guides</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">API</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Légal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Conditions d'utilisation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Politique de confidentialité</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Mentions légales</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2023 InventairePro. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.732 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing; 