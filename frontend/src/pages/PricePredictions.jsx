import { Calendar, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import PriceChart from '../components/analytics/PriceChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { analyticsAPI } from '../services/api';

const PricePredictions = () => {
  const [formData, setFormData] = useState({
    crop_name: '',
    steps: 3
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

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
      const response = await analyticsAPI.getPricePrediction(formData);
      setPrediction(response.data.forecast);
    } catch (error) {
      console.error('Failed to get price prediction:', error);
      alert('Failed to get price prediction');
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend?.toLowerCase()) {
      case 'increase':
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case 'decrease':
        return <TrendingDown className="h-5 w-5 text-red-600" />;
      default:
        return <Minus className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend?.toLowerCase()) {
      case 'increase':
        return 'text-green-600 bg-green-100';
      case 'decrease':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900">Price Predictions</h1>
        <p className="text-gray-600 mt-2">
          Get price forecasts for your crops
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Crop Name
              </label>
              <select
                name="crop_name"
                value={formData.crop_name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select Crop</option>
                <option value="wheat">Wheat</option>
                <option value="rice">Rice</option>
                <option value="cotton">Cotton</option>
                <option value="sugarcane">Sugarcane</option>
                <option value="groundnut">Groundnut</option>
                <option value="maize">Maize</option>
                <option value="pulses">Pulses</option>
                <option value="soybean">Soybean</option>
                <option value="millets">Millets</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price Forecast Period (Days)
              </label>
              <input
                type="number"
                name="steps"
                value={formData.steps}
                onChange={handleChange}
                min="1"
                max="7"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
            >
              {loading ? 'Predicting...' : 'Get Price Forecast'}
            </button>
          </form>

          {/* Live Data Info */}
          {prediction && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Data Source</h4>
              <p className="text-xs text-blue-700">
                {prediction.api_success ? (
                  <>
                    <span className="font-medium">Live Market Data</span> - Connected to real-time API
                  </>
                ) : (
                  <>
                    <span className="font-medium">Fallback Data</span> - Using historical patterns
                  </>
                )}
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Market: {prediction.market}
              </p>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {loading ? (
            <LoadingSpinner text="Analyzing market trends..." />
          ) : prediction ? (
            <div className="space-y-6">
              {/* Current Price Card */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {prediction.crop} Price Analysis
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Current market trends and future predictions
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">
                      ₹{prediction.current_price}/kg
                    </p>
                    <p className="text-sm text-gray-600">Current Price</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Market Trend</p>
                    <div className="flex items-center justify-center mt-1">
                      {getTrendIcon(prediction.market_trend)}
                      <span className="ml-1 text-sm font-medium capitalize">
                        {prediction.market_trend}
                      </span>
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Recent Change</p>
                    <p className={`text-sm font-medium mt-1 ${
                      prediction.recent_change_percent > 0 ? 'text-green-600' :
                      prediction.recent_change_percent < 0 ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {prediction.recent_change_percent > 0 ? '+' : ''}{prediction.recent_change_percent}%
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Forecast Trend</p>
                    <div className="flex items-center justify-center mt-1">
                      {getTrendIcon(prediction.overall_trend)}
                      <span className="ml-1 text-sm font-medium">
                        {prediction.overall_trend}
                      </span>
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className={`text-sm font-medium mt-1 capitalize ${
                      prediction.confidence === 'high' ? 'text-green-600' :
                      prediction.confidence === 'medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {prediction.confidence}
                    </p>
                  </div>
                </div>
              </div>

              {/* Price Chart */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Price Forecast Chart
                </h3>
                <PriceChart data={prediction} />
              </div>

              {/* Detailed Forecast */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Detailed Forecast
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Current Price</p>
                        <p className="text-sm text-gray-600">Today</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ₹{prediction.current_price}
                      </p>
                      <p className="text-sm text-gray-600">Base price</p>
                    </div>
                  </div>

                  {prediction.predicted_prices.map((price, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="font-medium text-gray-900">Day {index + 1}</p>
                          <p className="text-sm text-gray-600 capitalize">
                            {prediction.predicted_trends[index]} trend expected
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          ₹{price}
                        </p>
                        <p className={`text-sm ${
                          price > prediction.current_price ? 'text-green-600' :
                          price < prediction.current_price ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {price > prediction.current_price ? '+' : ''}
                          {((price - prediction.current_price) / prediction.current_price * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendation */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Trading Recommendation
                </h3>
                <div className={`p-4 rounded-lg border-l-4 ${
                  prediction.recommendation.includes('sell') ? 'border-green-500 bg-green-50' :
                  prediction.recommendation.includes('wait') ? 'border-yellow-500 bg-yellow-50' :
                  'border-blue-500 bg-blue-50'
                }`}>
                  <p className="font-medium text-gray-900">{prediction.recommendation}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Based on {prediction.forecast_steps}-day forecast with {prediction.confidence} confidence
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Prediction Yet</h3>
              <p className="text-gray-500">
                Fill out the form to get price predictions for your crops.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricePredictions;