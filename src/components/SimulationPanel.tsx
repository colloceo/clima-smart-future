
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { TreePine, Factory, Droplets } from 'lucide-react';

const SimulationPanel = () => {
  const [deforestation, setDeforestation] = useState([0]);
  const [urbanization, setUrbanization] = useState([0]);
  const [irrigation, setIrrigation] = useState([0]);
  const [showResults, setShowResults] = useState(false);

  const runSimulation = () => {
    setShowResults(true);
    console.log('Running simulation with:', {
      deforestation: deforestation[0],
      urbanization: urbanization[0],
      irrigation: irrigation[0]
    });
  };

  const getImpactColor = (value: number) => {
    if (value > 0) return 'text-red-400';
    if (value < 0) return 'text-green-400';
    return 'text-gray-400';
  };

  const simulationResults = {
    temperature: deforestation[0] * 0.1 + urbanization[0] * 0.15 - irrigation[0] * 0.05,
    rainfall: -deforestation[0] * 0.2 - urbanization[0] * 0.1 + irrigation[0] * 0.1,
    humidity: -deforestation[0] * 0.15 + irrigation[0] * 0.2
  };

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Climate Scenario Simulation</CardTitle>
        <p className="text-sm text-muted-foreground">
          Adjust parameters to see potential climate impacts
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TreePine className="h-4 w-4 text-red-400" />
              <label className="text-sm font-medium">Deforestation Increase</label>
              <Badge variant="outline" className="text-xs">
                {deforestation[0]}%
              </Badge>
            </div>
            <Slider
              value={deforestation}
              onValueChange={setDeforestation}
              max={50}
              step={5}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Factory className="h-4 w-4 text-orange-400" />
              <label className="text-sm font-medium">Urbanization Rate</label>
              <Badge variant="outline" className="text-xs">
                {urbanization[0]}%
              </Badge>
            </div>
            <Slider
              value={urbanization}
              onValueChange={setUrbanization}
              max={40}
              step={5}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-blue-400" />
              <label className="text-sm font-medium">Irrigation Expansion</label>
              <Badge variant="outline" className="text-xs">
                {irrigation[0]}%
              </Badge>
            </div>
            <Slider
              value={irrigation}
              onValueChange={setIrrigation}
              max={30}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        <Button 
          onClick={runSimulation}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-600/90 hover:to-blue-600/90"
        >
          Run Simulation
        </Button>

        {showResults && (
          <div className="space-y-3 p-4 bg-gradient-to-r from-card/50 to-card/30 rounded-lg border border-border/50">
            <h3 className="font-medium text-foreground">Projected Impact (2030)</h3>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Temperature</div>
                <div className={`text-lg font-bold ${getImpactColor(simulationResults.temperature)}`}>
                  {simulationResults.temperature > 0 ? '+' : ''}{simulationResults.temperature.toFixed(1)}°C
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Rainfall</div>
                <div className={`text-lg font-bold ${getImpactColor(simulationResults.rainfall)}`}>
                  {simulationResults.rainfall > 0 ? '+' : ''}{simulationResults.rainfall.toFixed(1)}%
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Humidity</div>
                <div className={`text-lg font-bold ${getImpactColor(simulationResults.humidity)}`}>
                  {simulationResults.humidity > 0 ? '+' : ''}{simulationResults.humidity.toFixed(1)}%
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground mt-2">
              * Simulation based on current climate models and land use patterns
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SimulationPanel;
