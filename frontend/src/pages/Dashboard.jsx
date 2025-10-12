import { useEffect, useState } from 'react';
import CropRecommendationCard from '../components/dashboard/CropRecommendationCard';
import DiseaseRiskCard from '../components/dashboard/DiseaseRiskCard';
import PriceCard from '../components/dashboard/PriceCard';
import StatsCard from '../components/dashboard/StatsCard';
import WeatherCard from '../components/dashboard/WeatherCard';
import { analyticsAPI } from '../services/api';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // For demo, using farmer ID 1 - in real app, get from auth context
      const response = await analyticsAPI.getDashboard(1);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900">Agricultural Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's your farming overview for today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Weather Risk"
          value={dashboardData?.overall_risk_score || 'Low'}
          trend="stable"
          color={dashboardData?.overall_risk_score === 'High' ? 'red' : 'green'}
        />
        <StatsCard
          title="Crop Health"
          value="85%"
          trend="up"
          icon="health"
          color="green"
        />
        <StatsCard
          title="Market Prices"
          value="+2.3%"
          trend="up"
          icon="price"
          color="blue"
        />
        <StatsCard
          title="Soil Quality"
          value="Good"
          trend="stable"
          icon="soil"
          color="yellow"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <WeatherCard data={dashboardData?.weather_forecast} />
          <PriceCard data={dashboardData?.price_prediction} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <CropRecommendationCard data={dashboardData?.crop_recommendations} />
          <DiseaseRiskCard data={dashboardData?.disease_forecast} />
        </div>
      </div>

      {/* Suggestions */}
      {dashboardData?.farming_suggestions && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Farming Suggestions</h3>
          <div className="space-y-2">
            {dashboardData.farming_suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-3 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;