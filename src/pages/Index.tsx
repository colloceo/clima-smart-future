import React, { useState } from 'react';
import Header from '../components/Header';
import ClimateCard from '../components/ClimateCard';
import ClimateChart from '../components/ClimateChart';
import PredictionPanel from '../components/PredictionPanel';
import CropRecommendation from '../components/CropRecommendation';
import SimulationPanel from '../components/SimulationPanel';
import ApiConfig from '../components/ApiConfig';
import AIPredictionPanel from '../components/AIPredictionPanel';
import { Thermometer, CloudRain, Droplets, Wind } from 'lucide-react';

const Index = () => {
  const [apiConfig, setApiConfig] = useState({ mistralKey: '', weatherKey: '' });

  const handleApiConfigChange = (config: { mistralKey: string; weatherKey: string }) => {
    setApiConfig(config);
    console.log('API configuration updated');
  };

  // Sample climate data for charts
  const climateData = [
    { month: 'Jan', temperature: 22, rainfall: 45, humidity: 65 },
    { month: 'Feb', temperature: 24, rainfall: 38, humidity: 62 },
    { month: 'Mar', temperature: 26, rainfall: 95, humidity: 70 },
    { month: 'Apr', temperature: 25, rainfall: 180, humidity: 75 },
    { month: 'May', temperature: 23, rainfall: 165, humidity: 78 },
    { month: 'Jun', temperature: 21, rainfall: 85, humidity: 72 },
    { month: 'Jul', temperature: 20, rainfall: 55, humidity: 68 },
    { month: 'Aug', temperature: 21, rainfall: 65, humidity: 70 },
    { month: 'Sep', temperature: 23, rainfall: 45, humidity: 67 },
    { month: 'Oct', temperature: 25, rainfall: 85, humidity: 69 },
    { month: 'Nov', temperature: 24, rainfall: 125, humidity: 73 },
    { month: 'Dec', temperature: 23, rainfall: 95, humidity: 68 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-green-400 to-blue-400 bg-clip-text text-transparent">
            Climate Intelligence for Narok County
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AI-powered climate predictions and smart farming recommendations specifically tailored for Narok County's agricultural needs.
          </p>
        </section>

        {/* API Configuration */}
        <ApiConfig onConfigChange={handleApiConfigChange} />

        {/* AI Prediction Panel */}
        <section id="ai-predictions" className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">AI-Powered Climate Intelligence</h2>
          <AIPredictionPanel 
            mistralKey={apiConfig.mistralKey} 
            weatherKey={apiConfig.weatherKey} 
          />
        </section>

        {/* Current Climate Overview */}
        <section id="dashboard" className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Current Climate Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ClimateCard
              title="Temperature"
              value="24.5"
              unit="°C"
              icon={Thermometer}
              trend="up"
              change="+1.2°C from last year"
              color="text-red-400"
            />
            <ClimateCard
              title="Rainfall"
              value="1,285"
              unit="mm/year"
              icon={CloudRain}
              trend="down"
              change="-8% from average"
              color="text-blue-400"
            />
            <ClimateCard
              title="Humidity"
              value="72"
              unit="%"
              icon={Droplets}
              trend="stable"
              change="Normal range"
              color="text-green-400"
            />
            <ClimateCard
              title="Wind Speed"
              value="12.3"
              unit="km/h"
              icon={Wind}
              trend="up"
              change="+2.1 km/h"
              color="text-gray-400"
            />
          </div>
        </section>

        {/* Climate Trends */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Historical Climate Trends</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ClimateChart
              title="Temperature Trends"
              data={climateData}
              dataKey="temperature"
              color="#ef4444"
              type="line"
            />
            <ClimateChart
              title="Rainfall Patterns"
              data={climateData}
              dataKey="rainfall"
              color="#3b82f6"
              type="area"
            />
            <ClimateChart
              title="Humidity Levels"
              data={climateData}
              dataKey="humidity"
              color="#10b981"
              type="line"
            />
          </div>
        </section>

        {/* Traditional Predictions and Simulation */}
        <section id="predictions" className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Traditional Climate Models</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PredictionPanel />
            <SimulationPanel />
          </div>
        </section>

        {/* Crop Recommendations */}
        <section id="crops" className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Smart Agriculture Insights</h2>
          <CropRecommendation />
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border/50 mt-16">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              ClimaS - Empowering Climate-Smart Agriculture Through AI for Narok County
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <span>Data Sources: OpenWeatherMap, Mistral AI</span>
              <span>•</span>
              <span>Specialized for Narok County Agriculture</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;
