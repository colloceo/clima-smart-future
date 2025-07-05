
import React from 'react';
import { Cloud } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-card/50 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Cloud className="h-8 w-8 text-primary animate-float" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-climate-green rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-climate-green bg-clip-text text-transparent">
                ClimaS
              </h1>
              <p className="text-xs text-muted-foreground">Climate Smart Intelligence</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#dashboard" className="text-sm font-medium hover:text-primary transition-colors">
              Dashboard
            </a>
            <a href="#predictions" className="text-sm font-medium hover:text-primary transition-colors">
              Predictions
            </a>
            <a href="#simulation" className="text-sm font-medium hover:text-primary transition-colors">
              Simulation
            </a>
            <a href="#crops" className="text-sm font-medium hover:text-primary transition-colors">
              Crop Advisor
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
