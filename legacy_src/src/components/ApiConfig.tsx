import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Key, Eye, EyeOff } from 'lucide-react';

interface ApiConfigProps {
  onConfigChange: (config: { mistralKey: string; weatherKey: string }) => void;
}

const ApiConfig: React.FC<ApiConfigProps> = ({ onConfigChange }) => {
  const [mistralKey, setMistralKey] = useState('');
  const [weatherKey, setWeatherKey] = useState('');
  const [showKeys, setShowKeys] = useState(false);

  useEffect(() => {
    // Use updated API keys as defaults
    const defaultMistralKey = 'F1XSgWGoGHtrHGcrOMnzPiYYq8GiwqnY';
    const defaultWeatherKey = '43e1f492e74bf5a45a5a5b58a89b1ac0';
    
    // Load saved keys from localStorage or use defaults
    const savedMistralKey = localStorage.getItem('mistral_api_key') || defaultMistralKey;
    const savedWeatherKey = localStorage.getItem('weather_api_key') || defaultWeatherKey;
    
    setMistralKey(savedMistralKey);
    setWeatherKey(savedWeatherKey);
    
    // Auto-configure with the updated keys
    localStorage.setItem('mistral_api_key', savedMistralKey);
    localStorage.setItem('weather_api_key', savedWeatherKey);
    onConfigChange({ mistralKey: savedMistralKey, weatherKey: savedWeatherKey });
  }, [onConfigChange]);

  const handleSave = () => {
    localStorage.setItem('mistral_api_key', mistralKey);
    localStorage.setItem('weather_api_key', weatherKey);
    onConfigChange({ mistralKey, weatherKey });
    console.log('API keys saved to localStorage');
  };

  const handleSetDefaults = () => {
    const defaultMistralKey = 'F1XSgWGoGHtrHGcrOMnzPiYYq8GiwqnY';
    const defaultWeatherKey = '43e1f492e74bf5a45a5a5b58a89b1ac0';
    
    setMistralKey(defaultMistralKey);
    setWeatherKey(defaultWeatherKey);
    
    localStorage.setItem('mistral_api_key', defaultMistralKey);
    localStorage.setItem('weather_api_key', defaultWeatherKey);
    onConfigChange({ mistralKey: defaultMistralKey, weatherKey: defaultWeatherKey });
  };

  return (
    <Card className="bg-card/30 backdrop-blur-sm border-border/50 mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Key className="h-5 w-5 text-primary" />
          API Configuration
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          API keys are pre-configured and ready for climate predictions and farming advice
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="mistral-key">Mistral AI API Key</Label>
          <Input
            id="mistral-key"
            type={showKeys ? "text" : "password"}
            value={mistralKey}
            onChange={(e) => setMistralKey(e.target.value)}
            placeholder="Enter your Mistral AI API key"
            className="font-mono text-sm"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="weather-key">OpenWeatherMap API Key</Label>
          <Input
            id="weather-key"
            type={showKeys ? "text" : "password"}
            value={weatherKey}
            onChange={(e) => setWeatherKey(e.target.value)}
            placeholder="Enter your OpenWeatherMap API key"
            className="font-mono text-sm"
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90"
          >
            Save Keys
          </Button>
          <Button
            onClick={handleSetDefaults}
            variant="outline"
            className="border-primary/50"
          >
            Reset to Defaults
          </Button>
          <Button
            onClick={() => setShowKeys(!showKeys)}
            variant="outline"
            size="icon"
          >
            {showKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>

        <div className="bg-green-500/10 p-3 rounded-lg border border-green-500/20">
          <p className="text-sm text-green-400 font-medium">✓ API Keys Updated</p>
          <p className="text-xs text-muted-foreground">
            Your updated Mistral AI and OpenWeatherMap API keys are now active and ready for use.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ApiConfig;
