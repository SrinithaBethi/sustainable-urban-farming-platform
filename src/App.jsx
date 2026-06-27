import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/layout/Layout';

// Pages
import Login from './pages/Login';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import UrbanFarmRecords from './pages/UrbanFarmRecords';
import AIAdvisor from './pages/AIAdvisor';
import CropRecommendation from './pages/CropRecommendation';
import SmartIrrigation from './pages/SmartIrrigation';
import PestDetectionDemo from './pages/PestDetectionDemo';
import SustainabilityMetrics from './pages/SustainabilityMetrics';
import Reports from './pages/Reports';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function AppContent() {
  const { isLoggedIn, currentPage } = useApp();

  if (!isLoggedIn) {
    return <Login />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'dashboard': return <Dashboard />;
      case 'urban-farm-records': return <UrbanFarmRecords />;
      case 'ai-advisor': return <AIAdvisor />;
      case 'crop-recommendation': return <CropRecommendation />;
      case 'smart-irrigation': return <SmartIrrigation />;
      case 'pest-detection': return <PestDetectionDemo />;
      case 'sustainability': return <SustainabilityMetrics />;
      case 'reports': return <Reports />;
      case 'admin-dashboard': return <AdminDashboard />;
      case 'profile': return <Profile />;
      case 'settings': return <Settings />;
      default: return <Home />;
    }
  };

  return (
    <Layout>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
