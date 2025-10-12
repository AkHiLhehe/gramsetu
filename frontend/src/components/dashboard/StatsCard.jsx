import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

const StatsCard = ({ title, value, trend, icon, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-600 border-primary-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
  };

  const trendIcons = {
    up: <TrendingUp size={16} />,
    down: <TrendingDown size={16} />,
    stable: <Minus size={16} />,
  };

  return (
    <div className={`bg-white rounded-lg border ${colorClasses[color]} p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          {trendIcons[trend]}
          <span className="capitalize">{trend}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;