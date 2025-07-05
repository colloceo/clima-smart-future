
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, ArrowUp, ArrowDown } from 'lucide-react';

const PredictionPanel = () => {
  const [selectedHorizon, setSelectedHorizon] = useState('5');
  const [region, setRegion] = useState('kirinyaga');

  const predictions = {
    '5': {
      temperature: { value: '+2.1°C', trend: 'up', confidence: '87%' },
      rainfall: { value: '-12%', trend: 'down', confidence: '92%' },
      humidity: { value: '+5%', trend: 'up', confidence: '78%' }
    },
    '10': {
      temperature: { value: '+3.8°C', trend: 'up', confidence: '82%' },
      rainfall: { value: '-18%', trend: 'down', confidence: '89%' },
      humidity: { value: '+8%', trend: 'up', confidence: '75%' }
    },
    '15': {
      temperature: { value: '+5.2°C', trend: 'up', confidence: '74%' },
      rainfall: { value: '-25%', trend: 'down', confidence: '85%' },
      humidity: { value: '+12%', trend: 'up', confidence: '71%' }
    }
  };

  const currentPrediction = predictions[selectedHorizon as keyof typeof predictions];

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Calendar className="h-5 w-5 text-primary" />
          Climate Predictions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <Select value={selectedHorizon} onValueChange={setSelectedHorizon}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select time horizon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5 Years</SelectItem>
              <SelectItem value="10">10 Years</SelectItem>
              <SelectItem value="15">15 Years</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kirinyaga">Kirinyaga County</SelectItem>
              <SelectItem value="kiambu">Kiambu County</SelectItem>
              <SelectItem value="nakuru">Nakuru County</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 p-4 rounded-lg border border-red-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Temperature</span>
              <ArrowUp className="h-4 w-4 text-red-400" />
            </div>
            <div className="text-xl font-bold text-red-400 mt-1">
              {currentPrediction.temperature.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {currentPrediction.temperature.confidence} confidence
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-4 rounded-lg border border-blue-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Rainfall</span>
              <ArrowDown className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-xl font-bold text-blue-400 mt-1">
              {currentPrediction.rainfall.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {currentPrediction.rainfall.confidence} confidence
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-4 rounded-lg border border-green-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Humidity</span>
              <ArrowUp className="h-4 w-4 text-green-400" />
            </div>
            <div className="text-xl font-bold text-green-400 mt-1">
              {currentPrediction.humidity.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {currentPrediction.humidity.confidence} confidence
            </div>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90">
          Generate Detailed Report
        </Button>
      </CardContent>
    </Card>
  );
};

export default PredictionPanel;
