
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, ArrowUp, ArrowDown, FileText, Download } from 'lucide-react';

const PredictionPanel = () => {
  const [selectedHorizon, setSelectedHorizon] = useState('1');
  const [region, setRegion] = useState('narok');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  const predictions = {
    '1': {
      temperature: { value: '+0.8°C', trend: 'up', confidence: '94%' },
      rainfall: { value: '-5%', trend: 'down', confidence: '89%' },
      humidity: { value: '+2%', trend: 'up', confidence: '85%' }
    },
    '2': {
      temperature: { value: '+1.4°C', trend: 'up', confidence: '91%' },
      rainfall: { value: '-8%', trend: 'down', confidence: '87%' },
      humidity: { value: '+3%', trend: 'up', confidence: '82%' }
    },
    '3': {
      temperature: { value: '+2.1°C', trend: 'up', confidence: '87%' },
      rainfall: { value: '-12%', trend: 'down', confidence: '92%' },
      humidity: { value: '+5%', trend: 'up', confidence: '78%' }
    },
    '6': {
      temperature: { value: '+3.2°C', trend: 'up', confidence: '84%' },
      rainfall: { value: '-16%', trend: 'down', confidence: '88%' },
      humidity: { value: '+7%', trend: 'up', confidence: '76%' }
    },
    '10': {
      temperature: { value: '+5.2°C', trend: 'up', confidence: '74%' },
      rainfall: { value: '-25%', trend: 'down', confidence: '85%' },
      humidity: { value: '+12%', trend: 'up', confidence: '71%' }
    }
  };

  const currentPrediction = predictions[selectedHorizon as keyof typeof predictions];

  const generateDetailedReport = async () => {
    setIsGeneratingReport(true);
    
    // Simulate report generation
    setTimeout(() => {
      const reportData = {
        region: region === 'narok' ? 'Narok County' : 'Other Region',
        timeHorizon: selectedHorizon,
        predictions: currentPrediction,
        recommendations: [
          'Implement drought-resistant crop varieties',
          'Invest in water conservation systems',
          'Consider seasonal crop rotation strategies',
          'Enhance soil moisture retention techniques'
        ],
        risks: [
          'Increased water stress on crops',
          'Potential for reduced agricultural yields',
          'Need for adaptive farming practices'
        ]
      };

      // Create and download report
      const reportContent = `
CLIMATE PREDICTION REPORT
========================
Region: ${reportData.region}
Time Horizon: ${reportData.timeHorizon} Years
Generated: ${new Date().toLocaleDateString()}

CLIMATE PREDICTIONS:
-------------------
Temperature Change: ${currentPrediction.temperature.value} (${currentPrediction.temperature.confidence} confidence)
Rainfall Change: ${currentPrediction.rainfall.value} (${currentPrediction.rainfall.confidence} confidence)
Humidity Change: ${currentPrediction.humidity.value} (${currentPrediction.humidity.confidence} confidence)

RECOMMENDATIONS:
---------------
${reportData.recommendations.map(rec => `• ${rec}`).join('\n')}

RISK ASSESSMENT:
---------------
${reportData.risks.map(risk => `• ${risk}`).join('\n')}

AGRICULTURAL IMPLICATIONS:
-------------------------
Based on the predicted climate changes for ${reportData.region} over the next ${reportData.timeHorizon} years, farmers should prepare for:
- Higher temperatures requiring heat-resistant crop varieties
- Reduced rainfall necessitating improved irrigation systems  
- Modified growing seasons to adapt to changing conditions
- Enhanced soil and water conservation practices

This report is generated using traditional climate models and should be used in conjunction with AI-powered predictions for comprehensive planning.
      `;

      // Create download link
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `climate-report-${region}-${selectedHorizon}years.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setIsGeneratingReport(false);
      console.log('Detailed report generated and downloaded successfully');
    }, 2000);
  };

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
              <SelectItem value="1">1 Year</SelectItem>
              <SelectItem value="2">2 Years</SelectItem>
              <SelectItem value="3">3 Years</SelectItem>
              <SelectItem value="6">6 Years</SelectItem>
              <SelectItem value="10">10 Years</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="narok">Narok County</SelectItem>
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

        <Button 
          onClick={generateDetailedReport}
          disabled={isGeneratingReport}
          className="w-full bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90"
        >
          {isGeneratingReport ? (
            <>
              <FileText className="h-4 w-4 mr-2 animate-pulse" />
              Generating Report...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Generate Detailed Report
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PredictionPanel;
