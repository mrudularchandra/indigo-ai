import React, { useState } from 'react';
import { Sparkles, Wand2, RefreshCw, Copy, Check, Lightbulb, TrendingUp, Target, Zap, AlertCircle } from 'lucide-react';
import { aiService } from '../services/aiService';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AIGeneratedContent: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [error, setError] = useState('');
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  const prompts = [
    {
      id: 1,
      title: 'Trip Itinerary',
      icon: Target,
      placeholder: 'Generate a 5-day itinerary for Tokyo focused on food and culture...',
      category: 'Planning'
    },
    {
      id: 2,
      title: 'Destination Guide',
      icon: Lightbulb,
      placeholder: 'Create a comprehensive guide for visiting Bali in July...',
      category: 'Discovery'
    },
    {
      id: 3,
      title: 'Travel Tips',
      icon: TrendingUp,
      placeholder: 'Generate essential travel tips for first-time Europe travelers...',
      category: 'Tips'
    },
    {
      id: 4,
      title: 'Budget Breakdown',
      icon: Zap,
      placeholder: 'Create a detailed budget breakdown for a 2-week Thailand trip...',
      category: 'Finance'
    }
  ];

  const handleGenerate = async (promptId: number, placeholder: string) => {
    setSelectedPrompt(placeholder);
    setIsGenerating(true);
    setGeneratedContent('');
    setError('');

    // Check if API key is configured
    if (!aiService.hasApiKey()) {
      setError('Please configure your OpenAI API key in settings (click the gear icon in the header)');
      setIsGenerating(false);
      return;
    }

    let result;
    switch (promptId) {
      case 1:
        result = await aiService.generateTravelItinerary({
          destination: 'Tokyo',
          duration: '5 days',
          interests: 'food and culture'
        });
        break;
      case 2:
        result = await aiService.generateDestinationGuide('Bali', 'July');
        break;
      case 3:
        result = await aiService.generateTravelTips('first-time Europe travelers');
        break;
      case 4:
        result = await aiService.generateBudgetBreakdown({
          destination: 'Thailand',
          duration: '2 weeks',
          travelStyle: 'mid-range'
        });
        break;
      default:
        result = await aiService.generateContent(placeholder);
    }

    if (result.error) {
      setError(result.error);
      setIsGenerating(false);
      return;
    }

    // Typing effect for the generated content
    const content = result.content;
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < content.length) {
        setGeneratedContent(content.slice(0, index + 1));
        index += 3; // Typing speed
      } else {
        clearInterval(typingInterval);
        setIsGenerating(false);
      }
    }, 10);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = () => {
    const promptId = prompts.find(p => p.placeholder === selectedPrompt)?.id || 1;
    handleGenerate(promptId, selectedPrompt);
  };

  return (
    <section ref={sectionRef} id="ai-generated-content" className="py-24 bg-gradient-to-br from-surface-secondary to-primary-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl float-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl float-medium" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-full shadow-elevation-2 mb-8">
            <Wand2 className="h-6 w-6 animate-pulse" />
            <span className="text-body1 font-semibold">AI Content Generation</span>
          </div>
          <h2 className="text-h2 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 mb-6">
            Generate Travel Content with AI
          </h2>
          <p className={`text-h4 font-normal text-primary-700 max-w-3xl mx-auto bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 ${isVisible ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
            Use our generative AI to create personalized travel itineraries, guides, and recommendations in seconds
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prompt Selection */}
          <div className="space-y-4">
            <h3 className="text-h5 text-primary mb-6 flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>Choose What to Generate</span>
            </h3>
            
            {prompts.map((prompt, index) => (
              <button
                key={prompt.id}
                onClick={() => handleGenerate(prompt.id, prompt.placeholder)}
                disabled={isGenerating}
                className={`w-full bg-white shadow-lg border-2 text-left hover-lift group ${
                  selectedPrompt === prompt.placeholder 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-primary-300'
                } p-6 rounded-xl ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''} ${isVisible ? `animate-fadeInLeft delay-${(index + 3) * 100}` : 'opacity-0'}`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl ${
                    selectedPrompt === prompt.placeholder
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600 group-hover:bg-primary-100 group-hover:text-primary-600'
                  } transition-colors duration-300`}>
                    <prompt.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-h6 text-primary font-semibold">{prompt.title}</h4>
                      <span className="text-caption text-secondary bg-gray-100 px-2 py-1 rounded-full">
                        {prompt.category}
                      </span>
                    </div>
                    <p className="text-body2 text-secondary">{prompt.placeholder}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Generated Output */}
          <div className={`bg-white shadow-xl border border-gray-200 p-6 min-h-[500px] flex flex-col rounded-2xl hover-lift ${isVisible ? 'animate-fadeInRight delay-400' : 'opacity-0'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-h5 text-primary-700 flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-primary-500 animate-pulse" />
                <span className="font-semibold">AI-Generated Content</span>
              </h3>
              <div className="flex items-center space-x-2">
                {generatedContent && (
                  <>
                    <button
                      onClick={handleRegenerate}
                      disabled={isGenerating}
                      className="p-2 rounded-lg hover:bg-gray-100 text-primary-600 transition-all hover:scale-110 disabled:opacity-50 bg-white border border-gray-200 shadow-sm"
                      title="Regenerate"
                    >
                      <RefreshCw className={`h-5 w-5 ${isGenerating ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={handleCopy}
                      className="p-2 rounded-lg hover:bg-gray-100 text-primary-600 transition-all hover:scale-110 bg-white border border-gray-200 shadow-sm"
                      title="Copy to clipboard"
                    >
                      {copied ? <Check className="h-5 w-5 text-success-500" /> : <Copy className="h-5 w-5" />}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="flex-1 bg-gray-50 rounded-xl p-6 overflow-y-auto border border-gray-200">
              {isGenerating ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-4 rounded-full shadow-elevation-2">
                      <Sparkles className="h-6 w-6 animate-spin" />
                      <span className="text-body1 font-medium">AI is generating content...</span>
                    </div>
                  </div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center max-w-md">
                    <AlertCircle className="h-12 w-12 mx-auto mb-4 text-error-500" />
                    <p className="text-body1 text-error-600 mb-4">{error}</p>
                    <button
                      onClick={() => document.querySelector('[aria-label="AI Settings"]')?.dispatchEvent(new MouseEvent('click'))}
                      className="btn-contained bg-primary-500 text-white px-4 py-2"
                    >
                      Open Settings
                    </button>
                  </div>
                </div>
              ) : generatedContent ? (
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-body1 text-primary leading-relaxed">
                    {generatedContent}
                  </pre>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-center">
                  <div className="text-secondary">
                    <Wand2 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-body1">Select a prompt to generate AI content</p>
                  </div>
                </div>
              )}
            </div>

            {generatedContent && (
              <div className="mt-4 flex items-center justify-between text-caption text-secondary">
                <span>Generated by AI • {generatedContent.length} characters</span>
                <span className="flex items-center space-x-1">
                  <Sparkles className="h-4 w-4 text-primary-500" />
                  <span>Powered by Generative AI</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIGeneratedContent;
