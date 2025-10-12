import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const PriceChart = ({ data }) => {
  if (!data || !data.predicted_prices) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No price data available for chart
      </div>
    );
  }

  const chartData = data.predicted_prices.map((price, index) => ({
    day: `Day ${index + 1}`,
    price: price,
    trend: data.predicted_trends?.[index] || 'Stable'
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip 
            formatter={(value) => [`₹${value}`, 'Price']}
            labelFormatter={(label) => label}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#16a34a" 
            strokeWidth={2}
            dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;