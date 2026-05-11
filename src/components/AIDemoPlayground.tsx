import React, { useState } from 'react';
import { RotateCcw, Sparkles, Brain, Zap, Target, BarChart3, TrendingUp } from 'lucide-react';

const AIDemoPlayground: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<'trip' | 'price' | 'recommendation' | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);

  const demos = [
    {
      id: 'trip',
      title: 'AI Trip Generator',
      icon: Target,
      description: 'Watch AI create a complete travel itinerary in real-time',
      color: 'primary'
    },
    {
      id: 'price',
      title: 'Price Prediction AI',
      icon: TrendingUp,
      description: 'See AI analyze and predict optimal booking times',
      color: 'secondary'
    },
    {
      id: 'recommendation',
      title: 'Neural Recommendations',
      icon: Brain,
      description: 'Experience AI matching destinations to your preferences',
      color: 'success'
    }
  ];

  const runDemo = (demoId: string) => {
    setActiveDemo(demoId as 'trip' | 'price' | 'recommendation');
    setIsRunning(true);
    setProgress(0);
    setSteps([]);

    const demoSteps = {
      trip: [
        '🧠 Analyzing user preferences...',
        '🌍 Scanning 500+ destinations...',
        '📊 Processing travel patterns...',
        '✈️ Finding optimal flight routes...',
        '🏨 Selecting best accommodations...',
        '🎯 Generating personalized itinerary...',
        '✅ Trip plan complete!'
      ],
      price: [
        '📈 Collecting historical price data...',
        '🔍 Analyzing seasonal trends...',
        '🤖 Processing with ML models...',
        '📊 Predicting future price movements...',
        '💰 Identifying optimal booking window...',
        '⚡ Real-time market analysis...',
        '✅ Price prediction complete!'
      ],
      recommendation: [
        '🧠 Loading neural network model...',
        '👤 Analyzing user profile...',
        '🗺️ Processing destination data...',
        '🎯 Matching preferences to locations...',
        '⭐ Calculating compatibility scores...',
        '📊 Ranking recommendations...',
        '✅ Recommendations ready!'
      ]
    };

    const stepsToRun = demoSteps[demoId as keyof typeof demoSteps];
    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep < stepsToRun.length) {
        setProgress(((currentStep + 1) / stepsToRun.length) * 100);
        setSteps(prev => [...prev, stepsToRun[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 800);
  };

  const resetDemo = () => {
    setActiveDemo(null);
    setIsRunning(false);
    setProgress(0);
    setSteps([]);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-full shadow-elevation-2 mb-8">
            <Sparkles className="h-6 w-6" />
            <span className="text-body1 font-semibold">Interactive AI Demo</span>
          </div>
          <h2 className="text-h2 text-primary mb-6">
            Experience AI in Action
          </h2>
          <p className="text-h4 font-normal text-secondary max-w-3xl mx-auto">
            Watch our generative AI work in real-time with these interactive demonstrations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {demos.map((demo) => (
            <button
              key={demo.id}
              onClick={() => !isRunning && runDemo(demo.id)}
              disabled={isRunning}
              className={`card-elevated p-8 text-left hover:scale-[1.02] transition-all duration-300 group ${
                activeDemo === demo.id 
                  ? 'border-2 border-primary-500 bg-primary-50' 
                  : 'border-2 border-gray-200 hover:border-primary-300'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className={`p-4 rounded-2xl w-fit mb-6 ${
                activeDemo === demo.id
                  ? 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white'
                  : `bg-${demo.color}-100 text-${demo.color}-600 group-hover:bg-${demo.color}-200`
              } transition-all duration-300`}>
                <demo.icon className="h-8 w-8" />
              </div>
              <h3 className="text-h5 text-primary mb-3 font-semibold">{demo.title}</h3>
              <p className="text-body1 text-secondary">{demo.description}</p>
            </button>
          ))}
        </div>

        {/* Demo Output */}
        {activeDemo && (
          <div className="card-elevated p-8 bg-gradient-to-br from-gray-50 to-white border-2 border-primary-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-3 rounded-xl">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-h5 text-primary font-semibold">
                    {demos.find(d => d.id === activeDemo)?.title}
                  </h3>
                  <p className="text-body2 text-secondary">AI Processing in Real-Time</p>
                </div>
              </div>
              <button
                onClick={resetDemo}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="text-body2">Reset</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-body2 text-secondary">Progress</span>
                <span className="text-body2 font-semibold text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* AI Steps */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {steps.length === 0 && isRunning && (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-200 animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-success-100 p-2 rounded-lg">
                    <Zap className="h-5 w-5 text-success-600" />
                  </div>
                  <span className="text-body1 text-primary">{step}</span>
                  {index === steps.length - 1 && !isRunning && (
                    <div className="ml-auto">
                      <div className="bg-success-500 text-white px-3 py-1 rounded-full text-caption font-medium">
                        Complete
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* AI Stats */}
            {progress === 100 && (
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="bg-primary-50 p-4 rounded-xl text-center">
                  <BarChart3 className="h-6 w-6 text-primary-500 mx-auto mb-2" />
                  <p className="text-caption text-secondary">Data Points</p>
                  <p className="text-h6 text-primary font-semibold">2.4M</p>
                </div>
                <div className="bg-secondary-50 p-4 rounded-xl text-center">
                  <Brain className="h-6 w-6 text-secondary-500 mx-auto mb-2" />
                  <p className="text-caption text-secondary">AI Models</p>
                  <p className="text-h6 text-secondary font-semibold">12</p>
                </div>
                <div className="bg-success-50 p-4 rounded-xl text-center">
                  <TrendingUp className="h-6 w-6 text-success-500 mx-auto mb-2" />
                  <p className="text-caption text-secondary">Accuracy</p>
                  <p className="text-h6 text-success font-semibold">98.7%</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* AI Capabilities Grid */}
        <div className="mt-20">
          <h3 className="text-h3 text-primary text-center mb-12">AI Capabilities Showcase</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="bg-primary-100 p-4 rounded-2xl w-fit mx-auto mb-4">
                <Brain className="h-8 w-8 text-primary-600" />
              </div>
              <h4 className="text-h6 text-primary mb-2">Natural Language</h4>
              <p className="text-body2 text-secondary">Understands complex travel requests</p>
            </div>
            <div className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="bg-secondary-100 p-4 rounded-2xl w-fit mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-secondary-600" />
              </div>
              <h4 className="text-h6 text-primary mb-2">Data Analysis</h4>
              <p className="text-body2 text-secondary">Processes millions of data points</p>
            </div>
            <div className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="bg-success-100 p-4 rounded-2xl w-fit mx-auto mb-4">
                <Target className="h-8 w-8 text-success-600" />
              </div>
              <h4 className="text-h6 text-primary mb-2">Personalization</h4>
              <p className="text-body2 text-secondary">Tailors to individual preferences</p>
            </div>
            <div className="card p-6 text-center hover:scale-105 transition-all duration-300">
              <div className="bg-warning-100 p-4 rounded-2xl w-fit mx-auto mb-4">
                <Zap className="h-8 w-8 text-warning-600" />
              </div>
              <h4 className="text-h6 text-primary mb-2">Real-Time</h4>
              <p className="text-body2 text-secondary">Instant responses and updates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDemoPlayground;
