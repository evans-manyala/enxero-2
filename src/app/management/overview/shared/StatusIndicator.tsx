"use client";

import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react';

export type StatusType = 'healthy' | 'warning' | 'error' | 'offline' | 'loading';

interface StatusIndicatorProps {
  status: StatusType;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export function StatusIndicator({ 
  status, 
  label, 
  size = 'md', 
  showIcon = true,
  className 
}: StatusIndicatorProps) {
  const getStatusConfig = (status: StatusType) => {
    switch (status) {
      case 'healthy':
        return {
          icon: CheckCircle,
          color: 'bg-green-100 text-green-800',
          iconColor: 'text-green-500'
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          color: 'bg-yellow-100 text-yellow-800',
          iconColor: 'text-yellow-500'
        };
      case 'error':
        return {
          icon: XCircle,
          color: 'bg-red-100 text-red-800',
          iconColor: 'text-red-500'
        };
      case 'offline':
        return {
          icon: XCircle,
          color: 'bg-gray-100 text-gray-800',
          iconColor: 'text-gray-500'
        };
      case 'loading':
        return {
          icon: Clock,
          color: 'bg-blue-100 text-blue-800',
          iconColor: 'text-blue-500'
        };
      default:
        return {
          icon: Clock,
          color: 'bg-gray-100 text-gray-800',
          iconColor: 'text-gray-500'
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  if (label) {
    return (
      <Badge className={`${config.color} ${className}`}>
        {showIcon && <Icon className={`${sizeClasses[size]} mr-1`} />}
        {label}
      </Badge>
    );
  }

  return (
    <div className={`flex items-center ${className}`}>
      {showIcon && <Icon className={`${sizeClasses[size]} ${config.iconColor}`} />}
    </div>
  );
}
