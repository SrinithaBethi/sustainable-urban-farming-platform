export const initialRecords = []; // Starts completely empty as required

export const initialActivities = [
  { id: 'act-1', timestamp: '2026-06-27 08:30', type: 'System', message: 'Sustainable AI-Based Urban Farming Management Platform initialized. Record database is currently empty. Add your first urban farm record to begin smart city AI telemetry tracking.' }
];

export const initialUsers = [
  { id: 'usr-1', name: 'Admin User', role: 'Chief Urban Farm Director', email: 'admin@urbanfarm.com', status: 'Active', joinDate: '2025-01-15' },
  { id: 'usr-2', name: 'Sarah Jenkins', role: 'Rooftop Hydroponics Lead', email: 'sjenkins@urbanfarm.com', status: 'Active', joinDate: '2025-04-20' },
  { id: 'usr-3', name: 'David Chen', role: 'Vertical Farm AI Architect', email: 'dchen@urbanfarm.com', status: 'Active', joinDate: '2025-08-12' }
];

export const initialCurrentUser = {
  name: 'Admin User',
  title: 'Chief Urban Farm Director',
  email: 'admin@urbanfarm.com',
  phone: '+1 (555) 492-8831',
  location: 'Downtown Metropolitan Agriculture Center, NY',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  department: 'Smart City High-Density Agriculture',
  bio: 'Expert in high-density urban agriculture, vertical hydroponics, and rooftop greenhouse optimization. Overseeing automated AI decision support for sustainable smart city food production.',
  joinedYear: '2025'
};

export const initialSettings = {
  notifications: {
    emailAlerts: true,
    smsAlerts: false,
    pestWarning: true,
    waterLevelLow: true,
    weeklyReports: true
  },
  automation: {
    autoIrrigation: true,
    smartFertilizerDosage: true,
    dronePatrols: true,
    saveSurplusSolar: true
  },
  system: {
    temperatureUnit: 'Celsius',
    preferredCurrency: 'USD ($)',
    refreshInterval: 30, // seconds
    language: 'English'
  }
};
