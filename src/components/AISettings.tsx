import React, { useState, useEffect } from 'react';
import { X, Key, Eye, EyeOff, Check, AlertCircle, Sparkles, ChevronDown } from 'lucide-react';
import { aiService } from '../services/aiService';

interface AISettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const AISettings: React.FC<AISettingsProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState('');
  const [provider, setProvider] = useState<'openai' | 'kimi' | 'gemini'>('openai');
  const [showProviderDropdown, setShowProviderDropdown] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const savedKey = aiService.getApiKey();
      if (savedKey) {
        setApiKey(savedKey);
      }
      const savedProvider = aiService.getProvider();
      setProvider(savedProvider);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError('Please enter an API key');
      return;
    }

    // OpenAI keys start with 'sk-'
    if (provider === 'openai' && !apiKey.startsWith('sk-')) {
      setError('Invalid API key format. OpenAI keys start with "sk-"');
      return;
    }

    aiService.setApiKey(apiKey);
    aiService.setProvider(provider);
    setIsSaved(true);
    setError('');

    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1500);
  };

  const handleClear = () => {
    aiService.clearApiKey();
    setApiKey('');
    setIsSaved(false);
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-elevation-4 max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-xl">
              <Key className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-h5 text-primary font-semibold">AI Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div>
            <label className="block text-body1 text-primary font-medium mb-2">
              AI Provider
            </label>
            <div className="relative">
              <button
                onClick={() => setShowProviderDropdown(!showProviderDropdown)}
                className="w-full input-box text-left flex items-center justify-between"
              >
                <span>
                  {provider === 'openai' ? 'OpenAI (GPT-3.5-turbo)' : 
                   provider === 'kimi' ? 'Kimi K2 (Moonshot AI)' : 
                   'Gemini (Google)'}
                </span>
                <ChevronDown className={`h-5 w-5 text-secondary transition-transform ${showProviderDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showProviderDropdown && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-elevation-2">
                  <button
                    onClick={() => {
                      setProvider('openai');
                      setShowProviderDropdown(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${provider === 'openai' ? 'bg-primary-50 text-primary-600' : ''}`}
                  >
                    OpenAI (GPT-3.5-turbo)
                  </button>
                  <button
                    onClick={() => {
                      setProvider('kimi');
                      setShowProviderDropdown(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${provider === 'kimi' ? 'bg-primary-50 text-primary-600' : ''}`}
                  >
                    Kimi K2 (Moonshot AI)
                  </button>
                  <button
                    onClick={() => {
                      setProvider('gemini');
                      setShowProviderDropdown(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${provider === 'gemini' ? 'bg-primary-50 text-primary-600' : ''}`}
                  >
                    Gemini (Google)
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-body1 text-primary font-medium mb-2">
              {provider === 'openai' ? 'OpenAI API Key' : 
               provider === 'kimi' ? 'Kimi API Key' : 
               'Gemini API Key'}
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setError('');
                }}
                placeholder={provider === 'openai' ? 'sk-...' : 
                 provider === 'kimi' ? 'Enter your API key' : 
                 'Paste your Gemini API key'}
                className="input-box pr-12"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              >
                {showKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {error && (
              <div className="flex items-center space-x-2 mt-2 text-error-500 text-body2">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <Sparkles className="h-5 w-5 text-primary-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-body2 text-primary-700 mb-2">
                  Get your API key from{' '}
                  <a
                    href={
                      provider === 'openai' ? 'https://platform.openai.com/api-keys' :
                      provider === 'kimi' ? 'https://platform.moonshot.cn' :
                      'https://makersuite.google.com/app/apikey'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 font-semibold hover:underline"
                  >
                    {provider === 'openai' ? 'OpenAI Platform' :
                     provider === 'kimi' ? 'Moonshot AI Platform' :
                     'Google AI Studio'}
                  </a>
                </p>
                <p className="text-caption text-primary-600">
                  Your key is stored locally in your browser and never sent to our servers.
                </p>
              </div>
            </div>
          </div>

          {/* Status */}
          {aiService.hasApiKey() && !error && (
            <div className="flex items-center space-x-2 text-success-600 text-body2">
              <Check className="h-4 w-4" />
              <span>API key is configured</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex space-x-3 mt-6">
          <button
            onClick={handleClear}
            className="flex-1 btn-outlined border-gray-300 text-secondary hover:bg-gray-50"
          >
            Clear
          </button>
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`flex-1 btn-contained bg-gradient-to-r from-primary-500 to-secondary-500 text-white ${
              isSaved ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isSaved ? (
              <span className="flex items-center justify-center space-x-2">
                <Check className="h-4 w-4" />
                <span>Saved!</span>
              </span>
            ) : (
              'Save API Key'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AISettings;
