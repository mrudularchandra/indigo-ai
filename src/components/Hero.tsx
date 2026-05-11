import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Play, Brain, Cpu, Network, Wand2 } from 'lucide-react';
import { useScrollAnimation, useParallax } from '../hooks/useScrollAnimation';

const Hero: React.FC = () => {
  const [typingText, setTypingText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const { ref: heroRef, isVisible } = useScrollAnimation<HTMLDivElement>();
  const parallaxOffset = useParallax(0.3);
  
  const phrases = [
    'Your Intelligent Travel Companion',
    'AI-Powered Journey Planning',
    'Smart Trip Generation',
    'Personalized Adventures'
  ];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let charIndex = 0;
    let isDeleting = false;
    const currentPhrase = phrases[currentPhraseIndex];

    const type = () => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setTypingText(currentPhrase.slice(0, charIndex + 1));
        charIndex++;
        timeout = setTimeout(type, 100);
      } else if (isDeleting && charIndex > 0) {
        setTypingText(currentPhrase.slice(0, charIndex - 1));
        charIndex--;
        timeout = setTimeout(type, 50);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        timeout = setTimeout(() => {
          isDeleting = true;
          type();
        }, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        timeout = setTimeout(type, 500);
      }
    };

    type();

    return () => clearTimeout(timeout);
  }, [currentPhraseIndex]);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-surface-secondary to-secondary-50 mb-16 parallax-container">
      {/* Animated Background with Gradient Mesh */}
      <div className="absolute inset-0 opacity-40 animate-gradient" style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.1) 25%, rgba(236,72,153,0.1) 50%, rgba(99,102,241,0.1) 75%, rgba(139,92,246,0.1) 100%)',
        backgroundSize: '400% 400%'
      }}>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(63, 81, 181, 0.15) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      {/* Neural Network Animation with Glassmorphism */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ transform: `translateY(${parallaxOffset}px)` }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse float-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-pulse float-medium" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-full blur-3xl animate-spin" style={{ animationDuration: '20s' }}></div>
        {/* Additional floating orbs */}
        <div className="absolute top-20 right-1/3 w-64 h-64 bg-warning-500/15 rounded-full blur-3xl float-fast"></div>
        <div className="absolute bottom-32 left-1/3 w-48 h-48 bg-error-500/15 rounded-full blur-3xl float-medium" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating AI Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: '0s' }}>
          <div className="card p-4 bg-white/80 backdrop-blur-sm shadow-elevation-2">
            <Brain className="h-8 w-8 text-primary-500" />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-bounce" style={{ animationDelay: '1s' }}>
          <div className="card p-4 bg-white/80 backdrop-blur-sm shadow-elevation-2">
            <Sparkles className="h-8 w-8 text-secondary-500" />
          </div>
        </div>
        <div className="absolute bottom-40 left-20 animate-bounce" style={{ animationDelay: '2s' }}>
          <div className="card p-4 bg-white/80 backdrop-blur-sm shadow-elevation-2">
            <Cpu className="h-8 w-8 text-warning-500" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 animate-bounce" style={{ animationDelay: '3s' }}>
          <div className="card p-4 bg-white/80 backdrop-blur-sm shadow-elevation-2">
            <Network className="h-8 w-8 text-error-500" />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* AI Badge with Glassmorphism */}
        <div className={`mb-8 inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-full shadow-elevation-2 ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}>
          <Sparkles className="h-5 w-5 animate-pulse" />
          <span className="text-body2 font-semibold">Powered by Generative AI</span>
        </div>

        {/* Main Heading with Typing Effect - Solid Background for Visibility */}
        <h1 className={`text-h1 mb-6 leading-tight max-w-4xl mx-auto min-h-[120px] ${isVisible ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
          <span className="bg-white/95 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl border border-gray-200 inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-700 font-bold">
              {typingText}
            </span>
            <span className="animate-pulse text-primary-600 font-bold">|</span>
          </span>
        </h1>

        {/* Subtitle with Solid Background for Better Readability */}
        <p className={`text-h4 font-normal text-primary-700 mb-12 max-w-3xl mx-auto leading-relaxed bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 ${isVisible ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
          Experience the future of travel with our <span className="text-primary-600 font-semibold">generative AI</span> that creates 
          personalized itineraries, discovers hidden gems, and adapts to your preferences in real-time.
        </p>

        {/* AI Capabilities Pills with Solid Backgrounds */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isVisible ? 'animate-fadeInUp delay-400' : 'opacity-0'}`}>
          <div className="bg-white shadow-lg border border-primary-200 flex items-center space-x-2 px-4 py-2 rounded-full hover-lift cursor-pointer">
            <Wand2 className="h-4 w-4 text-primary-600" />
            <span className="text-body2 text-primary-700 font-medium">Trip Generation</span>
          </div>
          <div className="bg-white shadow-lg border border-secondary-200 flex items-center space-x-2 px-4 py-2 rounded-full hover-lift cursor-pointer">
            <Brain className="h-4 w-4 text-secondary-600" />
            <span className="text-body2 text-secondary-700 font-medium">Smart Recommendations</span>
          </div>
          <div className="bg-white shadow-lg border border-warning-200 flex items-center space-x-2 px-4 py-2 rounded-full hover-lift cursor-pointer">
            <Cpu className="h-4 w-4 text-warning-600" />
            <span className="text-body2 text-warning-700 font-medium">Real-time Adaptation</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button 
            onClick={() => document.getElementById('search')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-contained bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white shadow-elevation-2 hover:shadow-elevation-3 ripple transform hover:scale-105 transition-all duration-200"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            <span>Generate AI Trip</span>
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
          
          <button 
            onClick={() => document.getElementById('ai-features')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outlined border-2 border-primary-500 text-primary-500 hover:bg-primary-50 ripple"
          >
            <Play className="h-5 w-5 mr-2" />
            <span>See AI in Action</span>
          </button>
        </div>

        {/* AI Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="card-elevated p-8 hover:scale-105 transition-all duration-300 group bg-gradient-to-br from-white to-primary-50">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-4 w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-elevation-2">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-h5 mb-3 text-primary">Generative Itineraries</h3>
            <p className="text-body1 text-secondary leading-relaxed">
              AI creates complete, personalized travel plans from scratch based on your preferences
            </p>
          </div>
          
          <div className="card-elevated p-8 hover:scale-105 transition-all duration-300 group bg-gradient-to-br from-white to-secondary-50">
            <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl p-4 w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-elevation-2">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-h5 mb-3 text-primary">Adaptive Learning</h3>
            <p className="text-body1 text-secondary leading-relaxed">
              Continuously learns from your feedback to improve future recommendations
            </p>
          </div>
          
          <div className="card-elevated p-8 hover:scale-105 transition-all duration-300 group bg-gradient-to-br from-white to-success-50">
            <div className="bg-gradient-to-br from-success-500 to-success-600 rounded-2xl p-4 w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-elevation-2">
              <Network className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-h5 mb-3 text-primary">Neural Matching</h3>
            <p className="text-body1 text-secondary leading-relaxed">
              Advanced neural networks find perfect matches for your travel style
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;