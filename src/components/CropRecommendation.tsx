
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
  const recommendedCropsNarok: CropData[] = [
    {
      name: 'Drought-Resistant Sorghum',
      suitability: 'high',
      expectedYield: '2.5-3.2 tons/ha',
      reasons: ['Tolerates Narok\'s semi-arid conditions', 'Heat resistant up to 35°C', 'Short growing season (90-120 days)', 'Thrives in 400-600mm rainfall'],
      riskFactors: ['Market price volatility', 'Bird damage during grain filling']
    },
    {
      name: 'Climate-Smart Maize (Drought Tolerant)',
      suitability: 'medium',
      expectedYield: '3.5-4.8 tons/ha',
      reasons: ['Improved varieties for semi-arid areas', 'Good market demand in Narok', 'Suitable for 500-800mm rainfall'],
      riskFactors: ['Water stress in dry spells', 'Temperature extremes above 32°C', 'Requires supplemental irrigation']
    },
    {
      name: 'Cassava',
      suitability: 'high',
      expectedYield: '12-18 tons/ha',
      reasons: ['Excellent drought tolerance', 'Grows well in Narok\'s red soils', 'Food security crop', 'Tolerates 400-900mm rainfall'],
      riskFactors: ['Processing requirements for value addition', 'Pest management needed']
    },
    {
      name: 'Cowpeas (Kunde)',
      suitability: 'high',
      expectedYield: '0.8-1.5 tons/ha',
      reasons: ['Nitrogen fixation improves soil', 'Drought tolerant legume', 'Short maturity (60-90 days)', 'Local market demand'],
      riskFactors: ['Aphid and thrips damage', 'Post-harvest storage challenges']
    },
    {
      name: 'Sunflower',
      suitability: 'medium',
      expectedYield: '1.2-2.0 tons/ha',
      reasons: ['Drought tolerant oilseed', 'Suitable for Narok\'s climate', 'Good for crop rotation'],
      riskFactors: ['Bird damage during seed formation', 'Market access challenges']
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
          Climate-Smart Crop Recommendations for Narok County
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Based on Narok County's semi-arid climate and predicted climate conditions (2025-2030)
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendedCropsNarok.map((crop, index) => (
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
                  <h4 className="text-sm font-medium text-green-400 mb-2">✓ Advantages for Narok</h4>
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
            <span className="text-sm font-medium text-primary">Narok County Climate Context</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Recommendations based on Narok County's semi-arid climate with average annual rainfall of 500-800mm, 
            temperatures ranging 12-28°C, and projected climate changes. Consider water-efficient irrigation, 
            soil conservation, and drought-tolerant varieties for sustainable farming.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CropRecommendation;
