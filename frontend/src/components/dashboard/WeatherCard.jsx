import { Cloud, CloudDrizzle, CloudRain, CloudSnow, Sun } from 'lucide-react';

const WeatherCard = ({ data }) => {
  const getWeatherIcon = (condition) => {
    const icons = {
      Sunny: Sun,
      Cloudy: Cloud,
      Rainy: CloudRain,
      Storm: CloudDrizzle,
      Snow: CloudSnow,
    };
    const Icon = icons[condition] || Sun;
    return <Icon size={24} />;
  };

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Forecast</h3>
        <div className="text-center text-gray-500 py-8">
          No weather data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Forecast</h3>
      
      {/* Current Weather */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Current Weather</p>
            <p className="text-2xl font-bold">{data.current_weather?.temp}°C</p>
            <p className="text-sm opacity-90 capitalize">{data.current_weather?.description}</p>
          </div>
          <div className="text-4xl">
            {getWeatherIcon(data.current_weather?.condition)}
          </div>
        </div>
      </div>

      {/* Forecast */}
      <div className="grid grid-cols-3 gap-4">
        {data.detailed_forecast?.slice(0, 3).map((day, index) => (
          <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="mb-2">
              {getWeatherIcon(day.weather)}
            </div>
            <p className="text-sm font-medium text-gray-900">{day.temperature}°C</p>
            <p className="text-xs text-gray-600 capitalize">{day.weather}</p>
            {day.rainfall_mm > 0 && (
              <p className="text-xs text-blue-600 mt-1">{day.rainfall_mm}mm</p>
            )}
          </div>
        ))}
      </div>

      {/* Alerts */}
      {data.alerts && data.alerts.length > 0 && (
        <div className="mt-4 space-y-2">
          {data.alerts.slice(0, 2).map((alert, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg text-sm ${
                alert.severity === 'high'
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : alert.severity === 'medium'
                  ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                  : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}
            >
              <p className="font-medium">{alert.alert}</p>
              <p className="text-xs mt-1">{alert.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherCard;