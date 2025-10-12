export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
  },
  ANALYTICS: {
    PRICE_PREDICT: '/analytics/price-predict',
    DISEASE_PREDICT: '/analytics/disease-predict',
    WEATHER_ALERTS: '/analytics/weather-alerts',
    CROP_RECOMMENDATIONS: '/analytics/crop-recommendations',
    DISEASE_DETECTION: '/analytics/disease-detection-image',
    DASHBOARD: '/analytics/dashboard',
    COMPREHENSIVE_ANALYSIS: '/analytics/comprehensive-analysis',
  },
  FARMERS: '/farmers',
  VENDORS: '/vendors',
  CROPS: '/crops',
  MARKET: '/market',
  TRANSACTIONS: '/transactions',
  NOTIFICATIONS: '/notifications',
};

export const SOIL_TYPES = [
  'Loam',
  'Clay Loam',
  'Sandy Loam',
  'Clay',
  'Sandy',
  'Silty Loam',
  'Silty Clay'
];

export const CROP_TYPES = [
  'Wheat',
  'Rice',
  'Cotton',
  'Sugarcane',
  'Groundnut',
  'Maize',
  'Pulses',
  'Soybean',
  'Millets'
];

export const SEASONS = [
  'Winter',
  'Summer',
  'Monsoon',
  'Rabi',
  'Kharif'
];

export const WEATHER_CONDITIONS = [
  'Sunny',
  'Cloudy',
  'Rainy',
  'Storm',
  'Partly Cloudy'
];

export const RISK_LEVELS = {
  low: { color: 'green', label: 'Low Risk' },
  medium: { color: 'yellow', label: 'Medium Risk' },
  high: { color: 'red', label: 'High Risk' }
};