import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const DiseaseChart = ({ data }) => {
  if (!data || !data.image_analysis) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No disease data available for chart
      </div>
    );
  }

  const chartData = [
    { name: 'Primary Disease', value: data.image_analysis.primary_prediction.confidence, color: '#ef4444' },
    { name: 'Alternative 1', value: data.image_analysis.alternative_predictions[0]?.confidence || 0, color: '#f97316' },
    { name: 'Alternative 2', value: data.image_analysis.alternative_predictions[1]?.confidence || 0, color: '#eab308' },
    { name: 'Other', value: 100 - data.image_analysis.primary_prediction.confidence - (data.image_analysis.alternative_predictions[0]?.confidence || 0) - (data.image_analysis.alternative_predictions[1]?.confidence || 0), color: '#6b7280' }
  ].filter(item => item.value > 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-sm">
          <p className="font-medium text-gray-900">{payload[0].name}</p>
          <p className="text-sm text-gray-600">
            Confidence: {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Summary */}
      <div className="text-center mt-4">
        <p className="text-sm font-medium text-gray-900">
          {data.image_analysis.primary_prediction.disease}
        </p>
        <p className={`text-sm font-medium ${
          data.image_analysis.primary_prediction.severity === 'High' ? 'text-red-600' :
          data.image_analysis.primary_prediction.severity === 'Medium' ? 'text-yellow-600' : 'text-green-600'
        }`}>
          {data.image_analysis.primary_prediction.severity} Severity
        </p>
      </div>
    </div>
  );
};

export default DiseaseChart;