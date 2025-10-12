import { Clock, Droplets, Sprout, TrendingUp } from 'lucide-react';

const CropRecommendationCard = ({ data }) => {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Crop Recommendations</h3>
        <div className="text-center text-gray-500 py-8">
          No crop recommendations available
        </div>
      </div>
    );
  }

  const topRecommendation = data[0];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Crop Recommendation</h3>
      
      <div className="space-y-4">
        {/* Main Recommendation */}
        <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Sprout className="h-5 w-5 text-primary-600 mr-2" />
              <h4 className="font-semibold text-primary-900">{topRecommendation.crop}</h4>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp className="h-4 w-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">
                {topRecommendation.score}% Match
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-xs text-primary-700">
            <div className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              <span>{topRecommendation.growing_requirements.duration_days} days</span>
            </div>
            <div className="flex items-center">
              <Droplets className="h-3 w-3 mr-1" />
              <span className="capitalize">{topRecommendation.growing_requirements.water_needs}</span>
            </div>
          </div>
        </div>

        {/* Reasons */}
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">Why this crop?</h5>
          <ul className="space-y-1">
            {topRecommendation.recommendation_reasons.slice(0, 3).map((reason, index) => (
              <li key={index} className="flex items-start text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                {reason}
              </li>
            ))}
          </ul>
        </div>

        {/* Economic Info */}
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Estimated Profit:</span>
            <span className="font-medium text-gray-900">
              ₹{topRecommendation.economic_analysis.estimated_profit_per_hectare.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-gray-600">ROI:</span>
            <span className="font-medium text-green-600">
              +{topRecommendation.economic_analysis.return_on_investment}%
            </span>
          </div>
        </div>

        {/* Other Recommendations */}
        {data.length > 1 && (
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Other options:</h5>
            <div className="flex flex-wrap gap-2">
              {data.slice(1, 4).map((crop, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {crop.crop} ({crop.score}%)
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropRecommendationCard;