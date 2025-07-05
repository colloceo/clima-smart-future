
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Thermometer, CloudRain, ArrowUp } from 'lucide-react';

interface CropData {
  name: string;
  suitability: 'high' | 'medium' | 'low';
  expectedYield: string;
  reasons: string[];
  riskFactors: string[];
}

const CropRecommendation = () => {
  const recommendedCrops: CropData[] = [
    {
      name: 'Drought-Resistant Sorghum',
      suitability: 'high',
      expectedYield: '2.5-3.2 tons/ha',
      reasons: ['Tolerates reduced rainfall', 'Heat resistant', 'Short growing season'],
      riskFactors: ['Market volatility']
    },
    {
      name: 'Climate-Smart Maize',
      suitability: 'medium',
      expectedYield: '4.0-5.5 tons/ha',
      reasons: ['Improved varieties available', 'Good market demand'],
      riskFactors: ['Water stress sensitivity', 'Temperature extremes']
    },
    {
      name: 'Cassava',
      suitability: 'high',
      expectedYield: '15-20 tons/ha',
      reasons: ['Drought tolerant', 'Climate resilient', 'Food security crop'],
      riskFactors: ['Processing requirements']
    }
  ];

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability) {
      case 'high': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <ArrowUp className="h-5 w-5 text-primary" />
          Climate-Smart Crop Recommendations
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Based on predicted climate conditions for Kirinyaga County (2025-2030)
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendedCrops.map((crop, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-card/50 to-card/30 p-4 rounded-lg border border-border/50"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{crop.name}</h3>
                  <p className="text-sm text-muted-foreground">Expected yield: {crop.expectedYield}</p>
                </div>
                <Badge className={getSuitabilityColor(crop.suitability)}>
                  {crop.suitability.toUpperCase()} SUITABILITY
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-green-400 mb-2">✓ Advantages</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {crop.reasons.map((reason, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-orange-400 mb-2">⚠ Risk Factors</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {crop.riskFactors.map((risk, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-orange-400 rounded-full"></div>
                        {risk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="h-4 w-4 text-primary" />
            <CloudRain className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Climate Context</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Recommendations based on projected +2.1°C temperature increase and -12% rainfall reduction. 
            Consider water-efficient irrigation and soil conservation practices.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CropRecommendation;
