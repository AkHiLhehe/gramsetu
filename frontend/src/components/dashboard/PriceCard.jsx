import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

const PriceCard = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Predictions</h3>
        <div className="text-center text-gray-500 py-8">
          No price data available
        </div>
      </div>
    );
  }

  const isPositive = data.price_change_percent > 0;
  const isNegative = data.price_change_percent < 0;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {data.crop} Price Prediction
      </h3>
      
      <div className="space-y-4">
        {/* Current Price */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Current Price:</span>
          <span className="text-lg font-bold text-gray-900">
            ₹{data.current_price}/kg
          </span>
        </div>

        {/* Trend */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Trend:</span>
          <div className={`flex items-center space-x-1 ${
            isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'
          }`}>
            {isPositive && <TrendingUp size={16} />}
            {isNegative && <TrendingDown size={16} />}
            {!isPositive && !isNegative && <Minus size={16} />}
            <span className="font-medium">{data.overall_trend}</span>
          </div>
        </div>

        {/* Change */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Predicted Change:</span>
          <span className={`font-medium ${
            isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'
          }`}>
            {isPositive ? '+' : ''}{data.price_change_percent}%
          </span>
        </div>

        {/* Recommendation */}
        <div className="bg-gray-50 rounded-lg p-3 mt-4">
          <p className="text-sm text-gray-700">
            <strong>Recommendation:</strong> {data.recommendation}
          </p>
        </div>

        {/* Price Forecast */}
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Price Forecast:</p>
          <div className="flex space-x-2">
            {data.predicted_prices?.map((price, index) => (
              <div key={index} className="flex-1 text-center bg-primary-50 rounded p-2">
                <p className="text-xs text-gray-600">Day {index + 1}</p>
                <p className="text-sm font-medium text-primary-700">₹{price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceCard;