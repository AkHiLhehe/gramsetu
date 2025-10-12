import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const DiseaseRiskCard = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Disease Risk</h3>
        <div className="text-center text-gray-500 py-8">
          No disease risk data available
        </div>
      </div>
    );
  }

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high':
      case 'higher':
        return 'red';
      case 'medium':
      case 'moderate':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'gray';
    }
  };

  const getRiskIcon = (risk) => {
    const color = getRiskColor(risk);
    switch (color) {
      case 'red':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'yellow':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'green':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  const risk = data.predicted_disease_risk;
  const color = getRiskColor(risk);
  const Icon = getRiskIcon(risk);

  const colorClasses = {
    red: 'bg-red-50 border-red-200 text-red-800',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    green: 'bg-green-50 border-green-200 text-green-800',
    gray: 'bg-gray-50 border-gray-200 text-gray-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Disease Risk Assessment</h3>
      
      <div className="space-y-4">
        {/* Risk Level */}
        <div className={`rounded-lg border p-4 ${colorClasses[color]}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {Icon}
              <span className="ml-2 font-medium capitalize">{risk} Risk</span>
            </div>
            <div className="text-sm">
              {data.crop} • {data.temperature}°C
            </div>
          </div>
        </div>

        {/* Factors */}
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">Risk Factors:</h5>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Temperature:</span>
              <span className={data.temperature > 30 ? 'text-yellow-600 font-medium' : 'text-gray-900'}>
                {data.temperature}°C
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Humidity:</span>
              <span className={data.humidity > 70 ? 'text-yellow-600 font-medium' : 'text-gray-900'}>
                {data.humidity}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Soil Type:</span>
              <span className="text-gray-900 capitalize">{data.soil_type}</span>
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="bg-gray-50 rounded-lg p-3">
          <h5 className="text-sm font-medium text-gray-700 mb-1">Recommended Action:</h5>
          <p className="text-sm text-gray-600">{data.suggested_action}</p>
        </div>

        {/* Prevention Tips */}
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">Prevention Tips:</h5>
          <ul className="space-y-1 text-sm text-gray-600">
            {risk === 'High' || risk === 'Higher' ? (
              <>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Apply preventive fungicide treatment
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Monitor crops daily for early signs
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Ensure proper spacing for air circulation
                </li>
              </>
            ) : risk === 'Medium' || risk === 'Moderate' ? (
              <>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Regular monitoring recommended
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Maintain optimal watering schedule
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Remove any infected plant material
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Continue regular maintenance
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Maintain good agricultural practices
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  Weekly monitoring sufficient
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DiseaseRiskCard;