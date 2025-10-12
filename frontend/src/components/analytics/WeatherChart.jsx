import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const WeatherChart = ({ data }) => {
  if (!data || !data.detailed_forecast) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No weather data available for chart
      </div>
    );
  }

  const chartData = data.detailed_forecast
    .filter(day => !day.is_current)
    .map(day => ({
      day: `Day ${day.day}`,
      temperature: day.temperature,
      rainfall: day.rainfall_mm,
      humidity: day.humidity
    }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Bar yAxisId="left" dataKey="temperature" fill="#f59e0b" name="Temperature (°C)" />
          <Bar yAxisId="right" dataKey="rainfall" fill="#3b82f6" name="Rainfall (mm)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;