import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialRecords,
  initialActivities,
  initialUsers,
  initialCurrentUser,
  initialSettings
} from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Load initial state from localStorage or fallback to defaults (empty records)
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_isLoggedIn');
    return saved ? JSON.parse(saved) : false;
  });

  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_records');
    return saved ? JSON.parse(saved) : initialRecords; // starts empty []
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_currentUser');
    return saved ? JSON.parse(saved) : initialCurrentUser;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [reportsCount, setReportsCount] = useState(() => {
    const saved = localStorage.getItem('urbanfarm_reportsCount');
    return saved ? JSON.parse(saved) : 0;
  });

  // Navigation state (active tab/page)
  const [currentPage, setCurrentPage] = useState('home');

  // Notification popup state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('urbanfarm_isLoggedIn', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('urbanfarm_reportsCount', JSON.stringify(reportsCount));
  }, [reportsCount]);

  // Auth actions
  const login = (email, password) => {
    setIsLoggedIn(true);
    setCurrentPage('home');
    showNotification('Welcome to Sustainable AI-Based Urban Farming Management Platform!');
    addActivity('User Login', `Authorized user logged in with email: ${email}`);
  };

  const logout = () => {
    setIsLoggedIn(false);
    showNotification('Successfully logged out.', 'info');
  };

  // Activity logger
  const addActivity = (type, message) => {
    const newAct = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      type,
      message
    };
    setActivities(prev => [newAct, ...prev.slice(0, 19)]); // Keep last 20
  };

  // Record CRUD (15 fields)
  const addRecord = (recordData) => {
    const newRecord = {
      ...recordData,
      id: `rec-${Date.now()}`,
      farmSize: Number(recordData.farmSize) || 50,
      temperature: Number(recordData.temperature) || 22,
      humidity: Number(recordData.humidity) || 60,
      rainfall: Number(recordData.rainfall) || 10,
      waterUsage: Number(recordData.waterUsage) || 120,
    };
    setRecords(prev => [newRecord, ...prev]);
    showNotification(`Successfully added urban farm record: ${newRecord.cropName}`);
    addActivity('Urban Farm Records', `Added new urban farm record: ${newRecord.cropName} (${newRecord.urbanFarmType}, ${newRecord.farmSize} sq.m)`);
  };

  const updateRecord = (id, updatedData) => {
    setRecords(prev => prev.map(rec => rec.id === id ? { 
      ...rec, 
      ...updatedData, 
      farmSize: Number(updatedData.farmSize) || rec.farmSize, 
      temperature: Number(updatedData.temperature) || rec.temperature, 
      humidity: Number(updatedData.humidity) || rec.humidity,
      rainfall: Number(updatedData.rainfall) || rec.rainfall, 
      waterUsage: Number(updatedData.waterUsage) || rec.waterUsage 
    } : rec));
    showNotification(`Updated urban farm record: ${updatedData.cropName}`);
    addActivity('Urban Farm Records', `Updated urban farm record for ${updatedData.cropName}`);
  };

  const deleteRecord = (id) => {
    const recToDelete = records.find(r => r.id === id);
    setRecords(prev => prev.filter(rec => rec.id !== id));
    if (recToDelete) {
      showNotification(`Deleted urban farm record: ${recToDelete.cropName}`, 'warning');
      addActivity('Urban Farm Records', `Deleted urban farm record: ${recToDelete.cropName}`);
    }
  };

  // User Admin CRUD
  const addUser = (userData) => {
    const newUser = {
      ...userData,
      id: `usr-${Date.now()}`,
      joinDate: new Date().toISOString().substring(0, 10),
      status: 'Active'
    };
    setUsers(prev => [newUser, ...prev]);
    showNotification(`Added urban farm personnel: ${newUser.name}`);
    addActivity('System Admin', `Onboarded new urban agriculture specialist: ${newUser.name} (${newUser.role})`);
  };

  const deleteUser = (id) => {
    const userToDelete = users.find(u => u.id === id);
    setUsers(prev => prev.filter(user => user.id !== id));
    if (userToDelete) {
      showNotification(`Revoked access for ${userToDelete.name}`, 'warning');
      addActivity('System Admin', `Removed user account: ${userToDelete.name}`);
    }
  };

  // Profile update
  const updateUserProfile = (profileData) => {
    setCurrentUser(prev => ({ ...prev, ...profileData }));
    showNotification('User profile updated successfully.');
    addActivity('User Profile', 'Updated personal account & urban farming bio details.');
  };

  // Settings update
  const updateSettings = (section, newValues) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...newValues
      }
    }));
    showNotification('System settings saved successfully.');
    addActivity('System Settings', `Updated configuration for [${section}] module.`);
  };

  const incrementReportsCount = () => {
    setReportsCount(prev => prev + 1);
  };

  // ===========================================================================
  // DYNAMIC COMPUTED METRICS (Starts at 0 or empty state when no records)
  // ===========================================================================

  const totalRecordsCount = records.length;
  const totalArea = records.reduce((acc, r) => acc + Number(r.farmSize || 0), 0);

  // Calculate dynamic Sustainability Score based on urban eco-friendly practices
  const calculateSustainabilityScore = () => {
    if (records.length === 0) return 0; // Starts from 0 as requested
    let totalScore = 0;
    records.forEach(rec => {
      let score = 70; // Base score
      if (rec.urbanFarmType.toLowerCase().includes('hydroponic')) score += 15; // highly water efficient
      if (rec.urbanFarmType.toLowerCase().includes('vertical')) score += 10; // highly space efficient
      if (rec.irrigationMethod.toLowerCase().includes('drip') || rec.irrigationMethod.toLowerCase().includes('automated')) score += 10;
      if (rec.fertilizer.toLowerCase().includes('organic') || rec.fertilizer.toLowerCase().includes('bio')) score += 10;
      totalScore += Math.min(100, Math.max(0, score));
    });
    return Math.round(totalScore / records.length);
  };

  const avgSustainabilityScore = calculateSustainabilityScore();

  // Dynamic water usage in Liters per month
  const totalWaterUsage = records.reduce((acc, r) => acc + Number(r.waterUsage || 0), 0);

  // Dynamic expected yield in kilograms (kg)
  const calculateExpectedYield = () => {
    if (records.length === 0) return 0;
    let totalYield = 0;
    records.forEach(r => {
      let yieldPerSqM = 3.5; // base kg per sq meter
      if (r.urbanFarmType.toLowerCase().includes('hydroponic')) yieldPerSqM *= 1.4;
      if (r.urbanFarmType.toLowerCase().includes('vertical')) yieldPerSqM *= 1.8;
      if (r.temperature > 25) yieldPerSqM *= 1.05;
      totalYield += (Number(r.farmSize) * yieldPerSqM);
    });
    return Math.round(totalYield);
  };

  const totalExpectedYield = calculateExpectedYield();

  // Dynamic Pest Risk Level
  const calculatePestRiskLevel = () => {
    if (records.length === 0) return 'None (0 Active Crops)';
    const highRiskCount = records.filter(r => r.humidity > 70 || r.temperature > 26 || r.growthStage === 'Flowering').length;
    if (highRiskCount === 0) return 'Low Risk (Controlled Urban Biome)';
    if (highRiskCount < records.length / 2) return 'Moderate Risk (Monitor Humidity & Mites)';
    return 'High Risk (Active Urban Greenhouse Vectors)';
  };

  const pestRiskLevel = calculatePestRiskLevel();

  // Dynamic carbon footprint estimate in kg CO2 saved
  const carbonFootprintSaved = records.length === 0 ? 0 : Math.round(totalArea * 18.4 + avgSustainabilityScore * 14);

  // Chart Data Generators (Automatically re-renders when records change)
  const getFarmSizeChartData = () => {
    if (records.length === 0) {
      return {
        labels: ['No Urban Farms Registered (0 sq.m)'],
        datasets: [
          {
            label: 'Farm Size (sq.meters)',
            data: [0],
            backgroundColor: ['rgba(100, 116, 139, 0.2)'],
            borderColor: ['#64748B'],
            borderWidth: 2,
          },
        ],
      };
    }
    return {
      labels: records.map(r => `${r.cropName} (${r.urbanFarmType})`),
      datasets: [
        {
          label: 'Farm Size (sq.meters)',
          data: records.map(r => r.farmSize),
          backgroundColor: [
            'rgba(16, 185, 129, 0.8)',
            'rgba(13, 148, 136, 0.8)',
            'rgba(6, 182, 212, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(245, 158, 11, 0.8)'
          ],
          borderColor: [
            '#10B981',
            '#0D9488',
            '#06B6D4',
            '#3B82F6',
            '#8B5CF6',
            '#F59E0B'
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const getWaterUsageTrendData = () => {
    if (records.length === 0) {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun (Current)'],
        datasets: [
          {
            label: 'Water Usage (Liters)',
            data: [0, 0, 0, 0, 0, 0],
            fill: true,
            backgroundColor: 'rgba(6, 182, 212, 0.1)',
            borderColor: 'rgba(6, 182, 212, 0.4)',
            tension: 0.3,
            borderWidth: 2,
            pointBackgroundColor: 'rgba(6, 182, 212, 0.4)',
          },
        ],
      };
    }
    const base = totalWaterUsage / 6;
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun (Current)'],
      datasets: [
        {
          label: 'Water Usage (Liters)',
          data: [
            Math.round(base * 1.05),
            Math.round(base * 0.95),
            Math.round(base * 1.1),
            Math.round(base * 1.2),
            Math.round(base * 1.05),
            Math.round(totalWaterUsage)
          ],
          fill: true,
          backgroundColor: 'rgba(6, 182, 212, 0.2)',
          borderColor: 'rgba(6, 182, 212, 1)',
          tension: 0.3,
          borderWidth: 2,
          pointBackgroundColor: 'rgba(6, 182, 212, 1)',
        },
      ],
    };
  };

  const getSustainabilityRadarData = () => {
    if (records.length === 0) {
      return {
        labels: ['Water Efficiency', 'LED Lighting Load', 'Space Utilization', 'Nutrient Recycling', 'Carbon Offset'],
        datasets: [
          {
            label: 'Your Urban Farm Score (0 - No Records)',
            data: [0, 0, 0, 0, 0],
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderColor: 'rgba(16, 185, 129, 0.4)',
            pointBackgroundColor: 'rgba(16, 185, 129, 0.4)',
            borderWidth: 2,
          },
          {
            label: 'City Agritech Benchmark',
            data: [70, 65, 80, 75, 60],
            backgroundColor: 'rgba(100, 116, 139, 0.2)',
            borderColor: 'rgba(100, 116, 139, 1)',
            pointBackgroundColor: 'rgba(100, 116, 139, 1)',
            borderWidth: 2,
          }
        ],
      };
    }
    return {
      labels: ['Water Efficiency', 'LED Lighting Load', 'Space Utilization', 'Nutrient Recycling', 'Carbon Offset'],
      datasets: [
        {
          label: 'Your Urban Farm Score',
          data: [
            Math.min(100, Math.round(avgSustainabilityScore * 1.05)),
            records.some(r => r.urbanFarmType.includes('vertical')) ? 92 : 72,
            records.some(r => r.urbanFarmType.includes('rooftop') || r.urbanFarmType.includes('vertical')) ? 95 : 75,
            records.some(r => r.urbanFarmType.includes('hydroponic')) ? 96 : 70,
            Math.min(100, Math.round(avgSustainabilityScore * 1.02))
          ],
          backgroundColor: 'rgba(16, 185, 129, 0.3)',
          borderColor: 'rgba(16, 185, 129, 1)',
          pointBackgroundColor: 'rgba(16, 185, 129, 1)',
          pointHoverBorderColor: 'rgba(16, 185, 129, 1)',
          borderWidth: 2,
        },
        {
          label: 'City Agritech Benchmark',
          data: [70, 65, 80, 75, 60],
          backgroundColor: 'rgba(100, 116, 139, 0.2)',
          borderColor: 'rgba(100, 116, 139, 1)',
          pointBackgroundColor: 'rgba(100, 116, 139, 1)',
          pointHoverBorderColor: 'rgba(100, 116, 139, 1)',
          borderWidth: 2,
        }
      ],
    };
  };

  const contextValue = {
    isLoggedIn,
    login,
    logout,
    currentPage,
    setCurrentPage,
    records,
    addRecord,
    updateRecord,
    deleteRecord,
    activities,
    addActivity,
    users,
    addUser,
    deleteUser,
    currentUser,
    updateUserProfile,
    settings,
    updateSettings,
    reportsCount,
    incrementReportsCount,
    notification,
    showNotification,
    // Dynamic computed values
    totalRecordsCount,
    totalArea,
    avgSustainabilityScore,
    totalWaterUsage,
    totalExpectedYield,
    pestRiskLevel,
    carbonFootprintSaved,
    // Chart getters
    getFarmSizeChartData,
    getWaterUsageTrendData,
    getSustainabilityRadarData
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
