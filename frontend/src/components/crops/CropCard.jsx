import { Calendar, Droplets, Sprout, Thermometer, TrendingUp } from 'lucide-react';

const CropCard = ({ crop, onEdit, onDelete }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getConfidenceColor = (confidence) => {
    switch (confidence?.toLowerCase()) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{crop.crop}</h3>
          <div className="flex items-center mt-1">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getScoreColor(crop.score)}`}>
              Score: {crop.score}%
            </span>
            <span className={`text-xs font-medium ml-2 ${getConfidenceColor(crop.confidence)}`}>
              {crop.confidence} Confidence
            </span>
          </div>
        </div>
        <div className="flex space-x-1">
          {onEdit && (
            <button
              onClick={() => onEdit(crop)}
              className="text-primary-600 hover:text-primary-800 p-1"
              title="Edit crop"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(crop.id)}
              className="text-red-600 hover:text-red-800 p-1"
              title="Delete crop"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Suitability Analysis */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Soil Match:</span>
          <span className={crop.suitability_analysis?.soil_match ? 'text-green-600 font-medium' : 'text-red-600'}>
            {crop.suitability_analysis?.soil_match ? '✓ Suitable' : '✗ Not Suitable'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Season Match:</span>
          <span className={crop.suitability_analysis?.season_match ? 'text-green-600 font-medium' : 'text-red-600'}>
            {crop.suitability_analysis?.season_match ? '✓ In Season' : '✗ Off Season'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Market Demand:</span>
          <span className="capitalize font-medium">
            {crop.suitability_analysis?.market_demand}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Risk Level:</span>
          <span className={`capitalize font-medium ${
            crop.suitability_analysis?.risk_level === 'low' ? 'text-green-600' :
            crop.suitability_analysis?.risk_level === 'medium' ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {crop.suitability_analysis?.risk_level}
          </span>
        </div>
      </div>

      {/* Growing Requirements */}
      <div className="border-t border-gray-200 pt-4 mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Growing Requirements</h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-3 h-3 mr-1" />
            <span>{crop.growing_requirements?.duration_days} days</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Droplets className="w-3 h-3 mr-1" />
            <span className="capitalize">{crop.growing_requirements?.water_needs}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Thermometer className="w-3 h-3 mr-1" />
            <span>{crop.growing_requirements?.temperature_range}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Sprout className="w-3 h-3 mr-1" />
            <span>pH {crop.growing_requirements?.ideal_ph}</span>
          </div>
        </div>
      </div>

      {/* Economic Analysis */}
      <div className="border-t border-gray-200 pt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Economic Analysis</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Estimated Profit:</span>
            <span className="font-medium text-green-600">
              ₹{crop.economic_analysis?.estimated_profit_per_hectare?.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Investment:</span>
            <span className="font-medium">
              ₹{crop.economic_analysis?.investment_required?.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">ROI:</span>
            <span className="font-medium text-green-600">
              +{crop.economic_analysis?.return_on_investment}%
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Break-even:</span>
            <span className="font-medium">{crop.economic_analysis?.breakeven_period}</span>
          </div>
        </div>
      </div>

      {/* Recommendation Reasons */}
      {crop.recommendation_reasons && crop.recommendation_reasons.length > 0 && (
        <div className="border-t border-gray-200 pt-4 mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Why this crop?</h4>
          <ul className="space-y-1">
            {crop.recommendation_reasons.slice(0, 3).map((reason, index) => (
              <li key={index} className="flex items-start text-xs text-gray-600">
                <TrendingUp className="w-3 h-3 text-green-500 mt-0.5 mr-1 flex-shrink-0" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CropCard;