
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface ClimateCardProps {
  title: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  trend: 'up' | 'down' | 'stable';
  change: string;
  color: string;
}

const ClimateCard: React.FC<ClimateCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  change,
  color
}) => {
  const trendColors = {
    up: 'text-red-400',
    down: 'text-blue-400',
    stable: 'text-green-400'
  };

  const trendSymbols = {
    up: '↗',
    down: '↘',
    stable: '→'
  };

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50 hover:bg-card/50 transition-all duration-300 hover:scale-105">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {value}
          <span className="text-sm font-normal text-muted-foreground ml-1">
            {unit}
          </span>
        </div>
        <div className={`text-xs ${trendColors[trend]} flex items-center mt-1`}>
          <span className="mr-1">{trendSymbols[trend]}</span>
          {change}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClimateCard;
