
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar, Brain, Loader2, Thermometer, CloudRain } from 'lucide-react';
import { fetchWeatherData, getMistralPrediction } from '../services/apiService';

interface AIPredictionPanelProps {
  mistralKey: string;
  weatherKey: string;
}

const AIPredictionPanel: React.FC<AIPredictionPanelProps> = ({ mistralKey, weatherKey }) => {
  const [selectedHorizon, setSelectedHorizon] = useState('1');
  const [isLoading, setIsLoading] = useState(false);
  const [currentWeather, setCurrentWeather] = useState<any>(null);
  const [prediction, setPrediction] = useState<string>('');

  const generatePrediction = async () => {
    if (!mistralKey || !weatherKey) {
      alert('API keys are not configured properly');
      return;
    }

    setIsLoading(true);
    console.log('Starting prediction generation...');

    try {
      // Fetch current weather data for Narok County
      const weatherData = await fetchWeatherData(weatherKey, 'Narok,KE');
      
      if (!weatherData) {
        throw new Error('Failed to fetch weather data');
      }

      setCurrentWeather(weatherData);
      console.log('Weather data set:', weatherData);

      // Get AI prediction and recommendations
      const aiPrediction = await getMistralPrediction(mistralKey, weatherData, selectedHorizon);
      setPrediction(aiPrediction);
      console.log('Prediction generated successfully');

    } catch (error) {
      console.error('Error generating prediction:', error);
      setPrediction('Failed to generate prediction. Please check your API keys and internet connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Brain className="h-5 w-5 text-primary" />
          AI Climate Prediction for Narok County
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Get AI-powered climate predictions and farming recommendations
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <Select value={selectedHorizon} onValueChange={setSelectedHorizon}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select prediction horizon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Year Ahead</SelectItem>
              <SelectItem value="2">2 Years Ahead</SelectItem>
              <SelectItem value="3">3 Years Ahead</SelectItem>
              <SelectItem value="6">6 Years Ahead</SelectItem>
              <SelectItem value="10">10 Years Ahead</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            onClick={generatePrediction}
            disabled={isLoading || !mistralKey || !weatherKey}
            className="bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4 mr-2" />
                Generate Prediction
              </>
            )}
          </Button>
        </div>

        {currentWeather && (
          <div className="bg-gradient-to-r from-card/50 to-card/30 p-4 rounded-lg border border-border/50">
            <h3 className="font-medium text-foreground mb-2 flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-primary" />
              Current Weather in Narok County
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Temperature:</span>
                <div className="font-medium text-red-400">{currentWeather.temperature}°C</div>
              </div>
              <div>
                <span className="text-muted-foreground">Humidity:</span>
                <div className="font-medium text-blue-400">{currentWeather.humidity}%</div>
              </div>
              <div>
                <span className="text-muted-foreground">Pressure:</span>
                <div className="font-medium text-green-400">{currentWeather.pressure} hPa</div>
              </div>
              <div>
                <span className="text-muted-foreground">Condition:</span>
                <div className="font-medium text-yellow-400 capitalize">{currentWeather.weather}</div>
              </div>
            </div>
          </div>
        )}

        {prediction && (
          <div className="bg-gradient-to-r from-blue-500/10 to-green-500/10 p-4 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="h-4 w-4 text-primary" />
              <span className="font-medium text-primary">AI Prediction & Recommendations</span>
              <Badge variant="outline" className="text-xs">
                {selectedHorizon} Year Horizon
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {prediction}
            </div>
          </div>
        )}

        {!mistralKey || !weatherKey ? (
          <div className="text-center py-4 text-muted-foreground">
            <p className="text-sm">API keys are automatically configured for climate predictions</p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default AIPredictionPanel;
