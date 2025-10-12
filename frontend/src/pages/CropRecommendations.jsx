import { Download, Filter, Sprout, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import CropCard from '../components/crops/CropCard';
import { analyticsAPI } from '../services/api';

const CropRecommendations = () => {
  const [formData, setFormData] = useState({
    location: '',
    soil_type: '',
    previous_crops: '',
    budget: 10000,
    farm_size: 1.0
  });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await analyticsAPI.getCropRecommendations(formData);
      setRecommendations(response.data.recommendations || []);
      setAnalysisData(response.data.location_analysis);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      alert('Failed to get crop recommendations');
    } finally {
      setLoading(false);
    }
  };

  const exportRecommendations = () => {
    if (recommendations.length === 0) return;

    const headers = ['Crop', 'Score', 'Confidence', 'Soil Match', 'Season Match', 'Market Demand', 'Risk Level', 'Estimated Profit', 'ROI', 'Duration'];
    const csvData = recommendations.map(rec => [
      rec.crop,
      rec.score,
      rec.confidence,
      rec.suitability_analysis.soil_match ? 'Yes' : 'No',
      rec.suitability_analysis.season_match ? 'Yes' : 'No',
      rec.suitability_analysis.market_demand,
      rec.suitability_analysis.risk_level,
      `₹${rec.economic_analysis.estimated_profit_per_hectare}`,
      `${rec.economic_analysis.return_on_investment}%`,
      `${rec.growing_requirements.duration_days} days`
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `crop-recommendations-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const soilTypes = [
    'Loam',
    'Clay Loam',
    'Sandy Loam',
    'Clay',
    'Sandy',
    'Silty Loam',
    'Silty Clay'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Crop Recommendations</h1>
            <p className="text-gray-600 mt-2">
              Get AI-powered crop suggestions based on your farm conditions
            </p>
          </div>
          {recommendations.length > 0 && (
            <button
              onClick={exportRecommendations}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center"
            >
              <Download size={20} className="mr-2" />
              Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <div className="flex items-center mb-4">
              <Filter size={20} className="text-gray-400 mr-2" />
              <h3 className="text-lg font-medium text-gray-900">Farm Details</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Punjab, India"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Soil Type
              </label>
              <select
                name="soil_type"
                value={formData.soil_type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select Soil Type</option>
                {soilTypes.map((soil) => (
                  <option key={soil} value={soil.toLowerCase()}>{soil}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Previous Crops (comma separated)
              </label>
              <input
                type="text"
                name="previous_crops"
                value={formData.previous_crops}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Wheat, Rice, Cotton"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Budget (₹)
              </label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Farm Size (hectares)
              </label>
              <input
                type="number"
                name="farm_size"
                value={formData.farm_size}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                min="0.1"
                step="0.1"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <TrendingUp size={20} className="mr-2" />
              )}
              {loading ? 'Analyzing...' : 'Get Recommendations'}
            </button>
          </form>

          {/* Location Analysis */}
          {analysisData && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Location Analysis</h4>
              <div className="space-y-2 text-xs text-blue-700">
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="font-medium">{analysisData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>Current Season:</span>
                  <span className="font-medium capitalize">{analysisData.current_season}</span>
                </div>
                <div className="flex justify-between">
                  <span>Weather:</span>
                  <span className="font-medium capitalize">{analysisData.current_weather}</span>
                </div>
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className="font-medium">{analysisData.temperature}°C</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {loading ? (
            <LoadingSpinner text="Analyzing farm conditions and generating recommendations..." />
          ) : recommendations.length > 0 ? (
            <div className="space-y-6">
              {/* Summary */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Recommended Crops ({recommendations.length})
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Based on your farm conditions in {analysisData?.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Top Recommendation</p>
                    <p className="text-lg font-bold text-primary-600">
                      {recommendations[0]?.crop}
                    </p>
                  </div>
                </div>

                {/* Optimization Suggestions */}
                {analysisData?.optimization_suggestions && (
                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="text-sm font-medium text-yellow-800 mb-2">
                      Soil Optimization Suggestions
                    </h4>
                    <ul className="space-y-1 text-sm text-yellow-700">
                      {analysisData.optimization_suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Crop Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendations.map((crop, index) => (
                  <CropCard key={index} crop={crop} />
                ))}
              </div>

              {/* Statistics */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendation Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Sprout className="h-8 w-8 text-green-600 mx-auto" />
                    <p className="text-sm text-gray-600 mt-2">High Confidence</p>
                    <p className="text-lg font-bold text-gray-900">
                      {recommendations.filter(r => r.confidence === 'High').length}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-blue-600 mx-auto" />
                    <p className="text-sm text-gray-600 mt-2">High Profit</p>
                    <p className="text-lg font-bold text-gray-900">
                      {recommendations.filter(r => r.suitability_analysis.market_demand === 'high').length}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <svg className="h-8 w-8 text-yellow-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <p className="text-sm text-gray-600 mt-2">Low Risk</p>
                    <p className="text-lg font-bold text-gray-900">
                      {recommendations.filter(r => r.suitability_analysis.risk_level === 'low').length}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <svg className="h-8 w-8 text-purple-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <p className="text-sm text-gray-600 mt-2">Season Match</p>
                    <p className="text-lg font-bold text-gray-900">
                      {recommendations.filter(r => r.suitability_analysis.season_match).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Sprout className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Recommendations Yet</h3>
              <p className="text-gray-500 mb-4">
                Fill out the farm details form to get AI-powered crop recommendations tailored to your specific conditions.
              </p>
              <div className="max-w-md mx-auto text-sm text-gray-600">
                <p className="mb-2">Our AI analyzes:</p>
                <ul className="space-y-1">
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Soil compatibility and nutrient requirements
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Seasonal suitability and climate conditions
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Market demand and profit potential
                  </li>
                  <li className="flex items-center justify-center">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                    Risk factors and crop rotation benefits
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommendations;