import { AlertTriangle, Cloud, CloudRain, CloudSnow, Info, Sun } from 'lucide-react';
import { useState } from 'react';
import WeatherChart from '../components/analytics/WeatherChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { analyticsAPI } from '../services/api';

const WeatherAlerts = () => {
  const [formData, setFormData] = useState({
    location: '',
    days: 3
  });
  const [weatherData, setWeatherData] = useState(null);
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
      const response = await analyticsAPI.getWeatherAlerts(formData);
      setWeatherData(response.data.alerts);
    } catch (error) {
      console.error('Failed to get weather data:', error);
      alert('Failed to get weather forecast');
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      Sunny: Sun,
      Cloudy: Cloud,
      Rainy: CloudRain,
      Storm: CloudRain,
      Snow: CloudSnow
    };
    const Icon = icons[condition] || Sun;
    return <Icon size={24} />;
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'alert':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      default:
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  const getAlertColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900">Weather Alerts & Forecast</h1>
        <p className="text-gray-600 mt-2">
          Get real-time weather forecasts and agricultural alerts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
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
                placeholder="e.g., Delhi, India"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Forecast Days
              </label>
              <select
                name="days"
                value={formData.days}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value={3}>3 Days</option>
                <option value={5}>5 Days</option>
                <option value={7}>7 Days</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
            >
              {loading ? 'Fetching...' : 'Get Weather Forecast'}
            </button>
          </form>

          {/* Live Data Info */}
          {weatherData && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Data Source</h4>
              <p className="text-xs text-blue-700">
                {weatherData.api_success ? (
                  <>
                    <span className="font-medium">Live Weather Data</span> - Connected to real-time API
                  </>
                ) : (
                  <>
                    <span className="font-medium">Fallback Data</span> - Using historical patterns
                  </>
                )}
              </p>
              <p className="text-xs text-blue-600 mt-1">
                Season: {weatherData.season}
              </p>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {loading ? (
            <LoadingSpinner text="Fetching weather data..." />
          ) : weatherData ? (
            <div className="space-y-6">
              {/* Current Weather */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {weatherData.location}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Current weather and {weatherData.detailed_forecast.length - 1}-day forecast
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">
                      {weatherData.current_weather.temp}°C
                    </p>
                    <p className="text-sm text-gray-600 capitalize">
                      {weatherData.current_weather.description}
                    </p>
                  </div>
                </div>

                {/* Current Weather Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Condition</p>
                    <div className="flex items-center justify-center mt-1">
                      {getWeatherIcon(weatherData.current_weather.condition)}
                      <span className="ml-2 text-sm font-medium capitalize">
                        {weatherData.current_weather.condition}
                      </span>
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Humidity</p>
                    <p className="text-lg font-bold text-gray-900 mt-1">
                      {weatherData.current_weather.humidity}%
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Wind Speed</p>
                    <p className="text-lg font-bold text-gray-900 mt-1">
                      {weatherData.current_weather.wind_speed} km/h
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Season</p>
                    <p className="text-lg font-bold text-gray-900 mt-1 capitalize">
                      {weatherData.season}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weather Chart */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Weather Forecast Chart
                </h3>
                <WeatherChart data={weatherData} />
              </div>

              {/* Alerts */}
              {weatherData.alerts && weatherData.alerts.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Agricultural Alerts
                  </h3>
                  <div className="space-y-4">
                    {weatherData.alerts.map((alert, index) => (
                      <div
                        key={index}
                        className={`border-l-4 p-4 rounded-r-lg ${
                          alert.severity === 'high' ? 'border-red-500 bg-red-50' :
                          alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                          'border-blue-500 bg-blue-50'
                        }`}
                      >
                        <div className="flex items-start">
                          {getAlertIcon(alert.type)}
                          <div className="ml-3 flex-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {alert.alert}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                              {alert.message}
                            </p>
                            <div className="mt-2">
                              <p className="text-xs font-medium text-gray-700">
                                Recommended Action:
                              </p>
                              <p className="text-xs text-gray-600 mt-1">
                                {alert.action}
                              </p>
                            </div>
                            <div className="mt-2">
                              <p className="text-xs font-medium text-gray-700">
                                Crop Impact:
                              </p>
                              <p className="text-xs text-gray-600 mt-1">
                                {alert.crop_impact}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                              alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              Day {alert.day}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Detailed Forecast */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Detailed Forecast
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {weatherData.detailed_forecast
                    .filter(day => !day.is_current)
                    .map((day, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-gray-900">Day {day.day}</h4>
                          <div className="flex items-center">
                            {getWeatherIcon(day.weather)}
                            <span className="ml-2 text-sm text-gray-600 capitalize">
                              {day.weather}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Temperature:</span>
                            <span className="font-medium">{day.temperature}°C</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Humidity:</span>
                            <span className="font-medium">{day.humidity}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Rainfall:</span>
                            <span className="font-medium">{day.rainfall_mm}mm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Wind:</span>
                            <span className="font-medium">{day.wind_speed} km/h</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Weather Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Average Temperature</p>
                    <p className="text-lg font-bold text-gray-900">
                      {weatherData.summary.avg_forecast_temperature}°C
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Total Rainfall</p>
                    <p className="text-lg font-bold text-gray-900">
                      {weatherData.summary.total_rainfall}mm
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Rainy Days</p>
                    <p className="text-lg font-bold text-gray-900">
                      {weatherData.summary.rainy_days}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Current Humidity</p>
                    <p className="text-lg font-bold text-gray-900">
                      {weatherData.summary.current_humidity}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Weather Data</h3>
              <p className="text-gray-500">
                Enter a location to get real-time weather forecasts and agricultural alerts.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherAlerts;