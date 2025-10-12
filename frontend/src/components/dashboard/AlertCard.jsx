import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const AlertCard = ({ type = 'info', title, message, action }) => {
  const alertConfig = {
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-800',
      iconColor: 'text-yellow-400'
    },
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800',
      iconColor: 'text-blue-400'
    },
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      iconColor: 'text-green-400'
    },
    error: {
      icon: AlertTriangle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      iconColor: 'text-red-400'
    }
  };

  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4`}>
      <div className="flex items-start">
        <Icon className={`${config.iconColor} h-5 w-5 mt-0.5 mr-3 flex-shrink-0`} />
        <div className="flex-1">
          <h4 className={`text-sm font-medium ${config.textColor}`}>{title}</h4>
          <p className={`text-sm ${config.textColor} mt-1`}>{message}</p>
          {action && (
            <div className="mt-2">
              {action}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertCard;