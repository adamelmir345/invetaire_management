import React, { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Reports = ({ isDarkMode }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [activeTab, setActiveTab] = useState('statistics');
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // États pour les données dynamiques
  const [equipmentData, setEquipmentData] = useState([]);
  const [maintenanceData, setMaintenanceData] = useState([]);

  // Charger les données d'équipement depuis l'API
  const loadEquipmentData = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.get('/api/equipments', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setEquipmentData(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des équipements:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Charger les données de maintenance depuis l'API
  const loadMaintenanceData = useCallback(async () => {
    try {
      const response = await axios.get('/api/maintenance-records', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setMaintenanceData(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des données de maintenance:", error);
    }
  }, []);

  // Effet pour charger les données initiales
  useEffect(() => {
    loadEquipmentData();
    loadMaintenanceData();
    
    // Configurer un intervalle pour rafraîchir les données toutes les 60 secondes
    const intervalId = setInterval(() => {
      loadEquipmentData();
      loadMaintenanceData();
    }, 60000);
    
    // Nettoyer l'intervalle lors du démontage du composant
    return () => clearInterval(intervalId);
  }, [loadEquipmentData, loadMaintenanceData]);

  // Données agrégées par type d'équipement (calculées dynamiquement)
  const equipmentByType = useMemo(() => {
    const typeMap = {};
    
    equipmentData.forEach(equipment => {
      if (!typeMap[equipment.type]) {
        typeMap[equipment.type] = {
          type: equipment.type,
          count: 0,
          availability: 100 // Valeur par défaut
        };
      }
      typeMap[equipment.type].count++;
    });
    
    return Object.values(typeMap);
  }, [equipmentData]);

  // Données agrégées par statut d'équipement (calculées dynamiquement)
  const equipmentByStatus = useMemo(() => [
    { 
      status: 'En service', 
      count: equipmentData.filter(item => item.status === 'En service').length, 
      color: '#22c55e' 
    },
    { 
      status: 'En maintenance', 
      count: equipmentData.filter(item => item.status === 'En maintenance').length, 
      color: '#eab308' 
    },
    { 
      status: 'Hors service', 
      count: equipmentData.filter(item => item.status === 'Hors service').length, 
      color: '#ef4444' 
    },
  ], [equipmentData]);

  // Historique de maintenance (données réelles de l'API)
  const maintenanceHistory = useMemo(() => {
    return maintenanceData.map(record => ({
      date: record.date,
      equipment: record.equipment?.designation || 'Équipement inconnu',
      type: record.type,
      status: record.status,
      duration: record.duration || 'N/A'
    }));
  }, [maintenanceData]);

  // Calcul dynamique des KPIs basé sur les données réelles
  const kpis = useMemo(() => {
    // Calculer la disponibilité moyenne (% d'équipements en service)
    const totalEquipment = equipmentData.length;
    const inServiceCount = equipmentData.filter(item => item.status === 'En service').length;
    const availabilityPercentage = totalEquipment > 0 
      ? Math.round((inServiceCount / totalEquipment) * 100 * 10) / 10
      : 0;
      
    // Calculer le taux de maintenance préventive
    const totalMaintenance = maintenanceData.length;
    const preventiveMaintenance = maintenanceData.filter(item => 
      item.type && item.type.toLowerCase().includes('préventive')
    ).length;
    const preventiveRate = totalMaintenance > 0 
      ? Math.round((preventiveMaintenance / totalMaintenance) * 100)
      : 0;
      
    return [
      { label: 'Disponibilité moyenne', value: `${availabilityPercentage}%`, trend: 'up', change: '+0.5%' },
      { label: 'Temps moyen entre pannes', value: '45 jours', trend: 'up', change: '+3 jours' },
      { label: 'Temps moyen de réparation', value: '2.5h', trend: 'down', change: '-30min' },
      { label: 'Taux de maintenance préventive', value: `${preventiveRate}%`, trend: 'up', change: '+5%' },
    ];
  }, [equipmentData, maintenanceData]);

  const filteredMaintenanceHistory = useMemo(() => {
    return maintenanceHistory.filter(item => {
      const matchesSearch = searchTerm === '' || 
        (item.equipment && item.equipment.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.type && item.type.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = selectedType === 'all' || item.type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, selectedType, maintenanceHistory]);

  const pieChartData = {
    labels: equipmentByType.map(item => item.type),
    datasets: [
      {
        data: equipmentByType.map(item => item.count),
        backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316'],
        borderColor: isDarkMode ? '#1f2937' : '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const barChartData = {
    labels: equipmentByStatus.map(item => item.status),
    datasets: [
      {
        label: 'Nombre d\'équipements',
        data: equipmentByStatus.map(item => item.count),
        backgroundColor: equipmentByStatus.map(item => item.color),
        borderColor: isDarkMode ? '#1f2937' : '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart'
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: isDarkMode ? '#ffffff' : '#111827',
          padding: 20,
          font: {
            size: 12,
            weight: 500
          },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: isDarkMode ? '#374151' : '#ffffff',
        titleColor: isDarkMode ? '#ffffff' : '#111827',
        bodyColor: isDarkMode ? '#ffffff' : '#111827',
        borderColor: isDarkMode ? '#4B5563' : '#E5E7EB',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 600
        },
        bodyFont: {
          size: 13
        },
        displayColors: true,
        boxWidth: 8,
        boxHeight: 8,
        usePointStyle: true,
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.raw || 0;
            return `${label}: ${value} unités`;
          }
        }
      }
    }
  }), [isDarkMode]);

  const handleExportPDF = useCallback(() => {
    setIsExporting(true);
    setIsLoading(true);
    
    try {
      // Méthode simplifiée : utiliser directement window.print() avec un contenu HTML bien formaté
      const printContents = document.createElement('div');
      
      // Générer la date actuelle
      const today = new Date().toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      // Créer le contenu HTML pour l'impression
      printContents.innerHTML = `
        <html>
          <head>
            <title>Rapport d'inventaire</title>
            <style>
              body { 
                font-family: Arial, sans-serif; 
                padding: 20px; 
                max-width: 1000px; 
                margin: 0 auto;
              }
              h1 { text-align: center; color: #2c3e50; }
              h2 { color: #3f51b5; margin-top: 20px; }
              .date { text-align: center; color: #7f8c8d; margin-bottom: 30px; }
              .section { margin-top: 30px; }
              table { 
                width: 100%; 
                border-collapse: collapse; 
                margin-top: 15px; 
                margin-bottom: 30px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
              }
              th { 
                background-color: #3f51b5; 
                color: white; 
                padding: 12px 8px; 
                text-align: left; 
              }
              td { 
                padding: 10px 8px; 
                border-bottom: 1px solid #ddd; 
              }
              tr:nth-child(even) { background-color: #f2f2f2; }
              tr:hover { background-color: #e9ecef; }
              .status-indicator {
                display: inline-block;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                margin-right: 6px;
              }
              .status-active { background-color: #22c55e; }
              .status-maintenance { background-color: #eab308; }
              .status-inactive { background-color: #ef4444; }
              .kpi-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: 20px;
                margin-bottom: 30px;
              }
              .kpi-card {
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 15px;
                background-color: #f8fafc;
              }
              .kpi-label {
                font-size: 14px;
                color: #64748b;
                margin-bottom: 5px;
              }
              .kpi-value {
                font-size: 24px;
                font-weight: bold;
                color: #1e293b;
              }
              .trend-up { color: #22c55e; }
              .trend-down { color: #ef4444; }
              .footer {
                margin-top: 40px;
                text-align: center;
                font-size: 12px;
                color: #64748b;
                border-top: 1px solid #e2e8f0;
                padding-top: 15px;
              }
              @media print {
                body { -webkit-print-color-adjust: exact; }
                .page-break { page-break-after: always; }
              }
            </style>
          </head>
          <body>
            <h1>Rapport d'inventaire</h1>
            <p class="date">Généré le ${today}</p>
            
            <div class="section">
              <h2>Indicateurs clés de performance</h2>
              <div class="kpi-grid">
                ${kpis.map(kpi => `
                  <div class="kpi-card">
                    <div class="kpi-label">${kpi.label}</div>
                    <div class="kpi-value">${kpi.value}</div>
                    <div class="${kpi.trend === 'up' ? 'trend-up' : 'trend-down'}">
                      ${kpi.trend === 'up' ? '↑' : '↓'} ${kpi.change}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <div class="section">
              <h2>État des équipements</h2>
              <table>
                <tr>
                  <th>État</th>
                  <th>Nombre</th>
                </tr>
                ${equipmentByStatus.map(item => `
                  <tr>
                    <td>
                      <span class="status-indicator ${item.status === 'En service' ? 'status-active' : 
                                                    item.status === 'En maintenance' ? 'status-maintenance' : 
                                                    'status-inactive'}"></span>
                      ${item.status}
                    </td>
                    <td>${item.count}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
            
            <div class="section">
              <h2>Répartition par type d'équipement</h2>
              <table>
                <tr>
                  <th>Type</th>
                  <th>Nombre</th>
                  <th>Disponibilité</th>
                </tr>
                ${equipmentByType.map(item => `
                  <tr>
                    <td>${item.type}</td>
                    <td>${item.count}</td>
                    <td>${item.availability}%</td>
                  </tr>
                `).join('')}
              </table>
            </div>
            
            ${(activeTab === 'maintenance' || activeTab === 'statistics') ? `
              <div class="page-break"></div>
              <div class="section">
                <h2>Historique des maintenances</h2>
                <table>
                  <tr>
                    <th>Date</th>
                    <th>Équipement</th>
                    <th>Type</th>
                    <th>Statut</th>
                    <th>Durée</th>
                  </tr>
                  ${filteredMaintenanceHistory.map(item => `
                    <tr>
                      <td>${item.date}</td>
                      <td>${item.equipment}</td>
                      <td>${item.type}</td>
                      <td>${item.status}</td>
                      <td>${item.duration}</td>
                    </tr>
                  `).join('')}
                </table>
              </div>
            ` : ''}
            
            <div class="footer">
              <p>© ${new Date().getFullYear()} - Système de gestion d'inventaire et de maintenance</p>
            </div>
          </body>
        </html>
      `;
      
      // Sauvegarde de l'état actuel de la page
      const originalContents = document.body.innerHTML;
      
      // Remplacement temporaire du contenu de la page
      document.body.innerHTML = printContents.innerHTML;
      
      // Impression
      window.print();
      
      // Restauration du contenu original
      document.body.innerHTML = originalContents;
      
      // Méthode alternative - Téléchargement d'un PDF simple pour les cas où l'impression échoue
      try {
        const doc = new jsPDF();
        const fileName = `rapport_inventaire_${new Date().toISOString().split('T')[0]}.pdf`;
        
        // Création d'un PDF simple avec seulement le titre
        doc.setFontSize(18);
        doc.setTextColor(44, 62, 80);
        doc.text('Rapport d\'inventaire', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Généré le ${today}`, doc.internal.pageSize.getWidth() / 2, 30, { align: 'center' });
        doc.setFontSize(10);
        doc.text('Pour une version complète, veuillez utiliser la fonction d\'impression du navigateur', 
                doc.internal.pageSize.getWidth() / 2, 40, { align: 'center' });
        
        // Sauvegarde du PDF simple
        doc.save(fileName);
      } catch (pdfError) {
        console.error('Erreur lors de la génération du PDF:', pdfError);
        // Ne pas afficher d'erreur car l'impression principale a probablement fonctionné
      }
      
    } catch (error) {
      console.error('Erreur lors de l\'exportation en PDF:', error);
      alert('Erreur lors de l\'exportation en PDF. Veuillez réessayer.');
    } finally {
      setIsExporting(false);
      setIsLoading(false);
    }
  }, [kpis, equipmentByStatus, equipmentByType, filteredMaintenanceHistory, activeTab]);

  const handleExportExcel = useCallback(() => {
    setIsExporting(true);
    setIsLoading(true);
    
    try {
      // Créer un nouveau classeur Excel
      const workbook = XLSX.utils.book_new();
      
      // Feuille 1: KPIs
      const kpiData = kpis.map(kpi => [
        kpi.label, kpi.value, kpi.trend === 'up' ? 'Hausse' : 'Baisse', kpi.change
      ]);
      const kpiSheet = XLSX.utils.aoa_to_sheet([
        ['Indicateur', 'Valeur', 'Tendance', 'Variation'],
        ...kpiData
      ]);
      XLSX.utils.book_append_sheet(workbook, kpiSheet, 'Indicateurs de performance');
      
      // Feuille 2: État des équipements
      const statusData = equipmentByStatus.map(item => [
        item.status, item.count
      ]);
      const statusSheet = XLSX.utils.aoa_to_sheet([
        ['État', 'Nombre d\'équipements'],
        ...statusData
      ]);
      XLSX.utils.book_append_sheet(workbook, statusSheet, 'État des équipements');
      
      // Feuille 3: Répartition par type
      const typeData = equipmentByType.map(item => [
        item.type, item.count, item.availability + '%'
      ]);
      const typeSheet = XLSX.utils.aoa_to_sheet([
        ['Type d\'équipement', 'Nombre', 'Disponibilité'],
        ...typeData
      ]);
      XLSX.utils.book_append_sheet(workbook, typeSheet, 'Répartition par type');
      
      // Feuille 4: Historique des maintenances
      const maintenanceData = filteredMaintenanceHistory.map(item => [
        item.date, item.equipment, item.type, item.status, item.duration
      ]);
      const maintenanceSheet = XLSX.utils.aoa_to_sheet([
        ['Date', 'Équipement', 'Type de maintenance', 'Statut', 'Durée'],
        ...maintenanceData
      ]);
      XLSX.utils.book_append_sheet(workbook, maintenanceSheet, 'Historique maintenance');
      
      // Feuille 5: Méta-informations
      const metaData = [
        ['Date de génération', new Date().toLocaleDateString('fr-FR')],
        ['Période', selectedPeriod === 'month' ? 'Ce mois' : selectedPeriod === 'quarter' ? 'Ce trimestre' : 'Cette année'],
        ['Filtres appliqués', selectedType === 'all' ? 'Tous les types' : selectedType],
        ['Nombre total d\'équipements', equipmentData.length.toString()],
        ['Nombre de maintenances', maintenanceData.length.toString()]
      ];
      const metaSheet = XLSX.utils.aoa_to_sheet(metaData);
      XLSX.utils.book_append_sheet(workbook, metaSheet, 'Informations');
      
      // Générer le fichier Excel
      const fileName = `rapport_inventaire_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(workbook, fileName);
      
      alert(`Rapport exporté en Excel avec succès: ${fileName}`);
    } catch (error) {
      console.error('Erreur lors de l\'exportation en Excel:', error);
      alert('Erreur lors de l\'exportation en Excel. Veuillez réessayer.');
    } finally {
      setIsExporting(false);
      setIsLoading(false);
    }
  }, [kpis, equipmentByStatus, equipmentByType, filteredMaintenanceHistory, selectedPeriod, selectedType, equipmentData, maintenanceData]);

  const handleTabChange = useCallback((tab) => {
    setIsLoading(true);
    setActiveTab(tab);
    // Rafraîchir les données lors du changement d'onglet
    loadEquipmentData();
    loadMaintenanceData();
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [loadEquipmentData, loadMaintenanceData]);

  const handlePeriodChange = useCallback((period) => {
    setIsLoading(true);
    setSelectedPeriod(period);
    // Rafraîchir les données lors du changement de période
    loadEquipmentData();
    loadMaintenanceData();
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [loadEquipmentData, loadMaintenanceData]);

  const handleTypeChange = useCallback((e) => {
    setIsLoading(true);
    setSelectedType(e.target.value);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const renderKPIs = useCallback(() => (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {kpis.map((kpi, index) => (
        <div
          key={index}
          className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer`}
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{kpi.label}</p>
          <div className="flex items-end space-x-2 mt-2">
            <p className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} transition-all duration-300 ${
              hoveredCard === index ? 'transform translate-x-1' : ''
            }`}>
              {kpi.value}
            </p>
            <div className={`flex items-center text-sm ${
              kpi.trend === 'up' ? 'text-green-500' : 'text-red-500'
            } transition-opacity duration-300 ${hoveredCard === index ? 'opacity-100' : 'opacity-75'}`}>
              {kpi.trend === 'up' ? '↑' : '↓'}
              <span className="ml-1">{kpi.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  ), [isDarkMode, hoveredCard]);

  const renderTabContent = useCallback(() => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      );
    }

    switch (activeTab) {
      case 'statistics':
        return (
          <div className="space-y-8 animate-fadeIn">
            {renderKPIs()}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm transform transition-all duration-300 hover:shadow-lg`}>
                <h3 className={`text-xl font-medium mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Répartition par type
                </h3>
                <div className="h-[400px] transition-all duration-300 hover:scale-[1.02]">
                  <Pie data={pieChartData} options={chartOptions} />
                </div>
              </div>
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm transform transition-all duration-300 hover:shadow-lg`}>
                <h3 className={`text-xl font-medium mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  État des équipements
                </h3>
                <div className="h-[400px] transition-all duration-300 hover:scale-[1.02]">
                  <Bar data={barChartData} options={chartOptions} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {equipmentByType.map((item, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm transform transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                >
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.type}</p>
                  <p className={`text-2xl font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.count}</p>
                  <p className={`text-sm mt-2 ${
                    item.availability >= 99 ? 'text-green-500' : item.availability >= 95 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    Disponibilité: {item.availability}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'maintenance':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
              <div className="flex flex-wrap gap-2">
                {['month', 'quarter', 'year'].map((period) => (
                  <button
                    key={period}
                    onClick={() => handlePeriodChange(period)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                      selectedPeriod === period
                        ? `${isDarkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'} shadow transform scale-105`
                        : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'} hover:scale-105`
                    }`}
                  >
                    {period === 'month' ? 'Ce mois' : period === 'quarter' ? 'Ce trimestre' : 'Cette année'}
                  </button>
                ))}
              </div>
              <div className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4 w-full lg:w-auto">
                <select
                  value={selectedType}
                  onChange={handleTypeChange}
                  className={`block w-full lg:w-48 rounded-md border-gray-300 py-2 text-sm transition-colors duration-300 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-indigo-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-indigo-500'
                  }`}
                >
                  <option value="all">Tous les types</option>
                  <option value="Maintenance préventive">Maintenance préventive</option>
                  <option value="Réparation">Réparation</option>
                  <option value="Mise à jour">Mise à jour</option>
                </select>
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className={`block w-full lg:w-64 rounded-md border-gray-300 py-2 text-sm transition-colors duration-300 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-indigo-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
                  }`}
                />
              </div>
            </div>
            <div className={`rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-lg`}>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className={isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}>
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Équipement</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Durée</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredMaintenanceHistory.map((item, index) => (
                      <tr
                        key={index}
                        className={`transform transition-colors duration-200 ${
                          isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{item.date}</td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'} font-medium`}>{item.equipment}</td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{item.type}</td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm`}>
                          <span className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-300 ${
                            item.status === 'Terminé'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                              : item.status === 'En cours'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>{item.duration}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            className={`text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors duration-300`}
                            onClick={() => alert('Détails de la maintenance')}
                          >
                            Voir détails
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }, [activeTab, isLoading, isDarkMode, selectedPeriod, selectedType, searchTerm, filteredMaintenanceHistory, chartOptions, renderKPIs]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <div className="max-w-[1600px] mx-auto px-6 xl:px-8 py-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0 mb-8">
          <div>
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-300`}>
              Rapports
            </h1>
            <p className={`mt-2 text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} transition-colors duration-300`}>
              Consultez les statistiques et l'historique des maintenances
            </p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={handleExportPDF}
              disabled={isExporting}
              className={`px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                isExporting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isExporting ? 'Exportation...' : 'PDF'}
            </button>
            <button
              onClick={handleExportExcel}
              disabled={isExporting}
              className={`px-6 py-2.5 text-sm font-medium text-white bg-green-600 rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
                isExporting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isExporting ? 'Exportation...' : 'Excel'}
            </button>
          </div>
        </div>

        <div className="mb-8">
          <nav className="flex space-x-6">
            {['statistics', 'maintenance'].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeTab === tab
                    ? `${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} shadow-sm transform scale-105`
                    : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'} hover:scale-105`
                }`}
              >
                {tab === 'statistics' ? 'Statistiques' : 'Historique des maintenances'}
              </button>
            ))}
          </nav>
        </div>

        {renderTabContent()}
      </div>
    </div>
  );
};

export default React.memo(Reports); 