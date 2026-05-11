interface AIResponse {
  content: string;
  error?: string;
}

type AIProvider = 'openai' | 'kimi' | 'gemini';

class AIService {
  private apiKey: string | null = null;
  private provider: AIProvider = 'openai';

  setApiKey(key: string) {
    this.apiKey = key;
    localStorage.setItem('ai_api_key', key);
  }

  setProvider(provider: AIProvider) {
    this.provider = provider;
    localStorage.setItem('ai_provider', provider);
  }

  getApiKey(): string | null {
    if (!this.apiKey) {
      this.apiKey = localStorage.getItem('ai_api_key');
    }
    return this.apiKey;
  }

  getProvider(): AIProvider {
    const savedProvider = localStorage.getItem('ai_provider') as AIProvider;
    if (savedProvider) {
      this.provider = savedProvider;
    }
    return this.provider;
  }

  clearApiKey() {
    this.apiKey = null;
    localStorage.removeItem('ai_api_key');
  }

  hasApiKey(): boolean {
    return !!this.getApiKey();
  }

  private getApiConfig() {
    const provider = this.getProvider();
    switch (provider) {
      case 'kimi':
        return {
          baseUrl: 'https://api.moonshot.cn/v1',
          model: 'moonshot-v1-8k',
          type: 'openai-compatible'
        };
      case 'gemini':
        return {
          baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
          model: 'gemini-pro',
          type: 'gemini'
        };
      case 'openai':
      default:
        return {
          baseUrl: 'https://api.openai.com/v1',
          model: 'gpt-3.5-turbo',
          type: 'openai-compatible'
        };
    }
  }

  async generateContent(prompt: string, systemPrompt: string = "You are a helpful AI travel assistant. Provide detailed, practical travel advice."): Promise<AIResponse> {
    const apiKey = this.getApiKey();
    
    if (!apiKey) {
      return {
        content: '',
        error: 'Please set your API key in the settings to use AI features.'
      };
    }

    const config = this.getApiConfig();

    try {
      // Handle Gemini API differently
      if (config.type === 'gemini') {
        return this.generateGeminiContent(prompt, systemPrompt, config, apiKey);
      }

      // OpenAI-compatible APIs (OpenAI, Kimi)
      const response = await fetch(`${config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: [
            {
              role: 'system',
              content: systemPrompt
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.error?.message || '';
        return this.handleApiError(response.status, errorMessage);
      }

      const data = await response.json();
      return {
        content: data.choices[0]?.message?.content || 'No response generated.'
      };
    } catch (error) {
      return {
        content: '',
        error: 'Network error. Please check your connection.'
      };
    }
  }

  private async generateGeminiContent(
    prompt: string, 
    systemPrompt: string, 
    config: { baseUrl: string; model: string; type: string }, 
    apiKey: string
  ): Promise<AIResponse> {
    try {
      // Combine system prompt and user prompt for Gemini
      const fullPrompt = `${systemPrompt}\n\nUser: ${prompt}`;

      const response = await fetch(
        `${config.baseUrl}/models/${config.model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: fullPrompt
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1500,
            }
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.error?.message || '';
        
        if (response.status === 400 && errorMessage.includes('API key not valid')) {
          return {
            content: '',
            error: `Invalid Gemini API Key. Please check your API key:\n\n1. Verify you've selected Gemini as the AI provider in settings\n2. Copy the API key exactly from Google AI Studio\n3. Get a new key from https://makersuite.google.com/app/apikey\n\nCurrent provider: Gemini`
          };
        }
        
        if (response.status === 429) {
          return {
            content: '',
            error: 'Rate limit exceeded. Please wait a moment and try again.'
          };
        }
        
        return {
          content: '',
          error: errorData.error?.message || 'Failed to generate content. Please check your API key.'
        };
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
      return { content };
    } catch (error) {
      return {
        content: '',
        error: 'Network error. Please check your connection.'
      };
    }
  }

  private handleApiError(status: number, errorMessage: string): AIResponse {
    // Provide more specific error messages
    if (status === 401 || errorMessage.includes('Invalid Authentication') || errorMessage.includes('invalid_api_key')) {
      const provider = this.getProvider();
      let providerName: string;
      let getKeyUrl: string;
      
      switch (provider) {
        case 'kimi':
          providerName = 'Kimi (Moonshot AI)';
          getKeyUrl = 'https://platform.moonshot.cn';
          break;
        case 'gemini':
          providerName = 'Gemini (Google)';
          getKeyUrl = 'https://makersuite.google.com/app/apikey';
          break;
        default:
          providerName = 'OpenAI';
          getKeyUrl = 'https://platform.openai.com/api-keys';
      }
      
      return {
        content: '',
        error: `Invalid API Key. Please check your ${providerName} API key:\n\n1. Verify you've selected the correct AI provider in settings\n2. Copy the API key exactly (no extra spaces)\n3. Get a new key from ${getKeyUrl}\n\nCurrent provider: ${providerName}`
      };
    }
    
    if (status === 429) {
      return {
        content: '',
        error: 'Rate limit exceeded. Please wait a moment and try again.'
      };
    }
    
    if (status === 500) {
      return {
        content: '',
        error: 'AI service temporarily unavailable. Please try again in a few moments.'
      };
    }
    
    return {
      content: '',
      error: errorMessage || 'Failed to generate content. Please check your API key and try again.'
    };
  }

  async generateTravelItinerary(params: {
    destination: string;
    duration: string;
    budget?: string;
    interests?: string;
  }): Promise<AIResponse> {
    const prompt = `Create a detailed ${params.duration} travel itinerary for ${params.destination}. 
    ${params.budget ? `Budget: ${params.budget}.` : ''}
    ${params.interests ? `Interests: ${params.interests}.` : ''}
    
    Include:
    - Day-by-day breakdown with morning, afternoon, and evening activities
    - Specific restaurant recommendations with cuisine types
    - Must-visit attractions with brief descriptions
    - Practical tips (transportation, best times to visit, local customs)
    - Budget estimates where relevant
    
    Format with emojis and clear sections for readability.`;

    return this.generateContent(prompt, "You are an expert travel planner with deep knowledge of destinations worldwide. Create detailed, practical itineraries that balance must-see attractions with local experiences.");
  }

  async generateDestinationGuide(destination: string, month?: string): Promise<AIResponse> {
    const prompt = `Create a comprehensive travel guide for ${destination}${month ? ` in ${month}` : ''}.
    
    Include:
    - Why visit this destination (best time, unique appeal)
    - Top must-visit areas/neighborhoods
    - Essential experiences and activities
    - Food and dining recommendations
    - Transportation tips
    - Budget breakdown (budget, mid-range, luxury)
    - Practical information (currency, language, visa requirements)
    - AI-powered tips for optimal experience
    
    Format with clear sections, emojis, and bullet points for easy reading.`;

    return this.generateContent(prompt, "You are a knowledgeable travel guide with expertise in destinations worldwide. Provide comprehensive, practical information that helps travelers plan memorable trips.");
  }

  async generateTravelTips(topic: string): Promise<AIResponse> {
    const prompt = `Generate essential travel tips for: ${topic}.
    
    Include:
    - Pre-trip preparation
    - Packing recommendations
    - On-the-ground advice
    - Common mistakes to avoid
    - Money-saving tips
    - Safety considerations
    
    Format with clear sections and practical, actionable advice.`;

    return this.generateContent(prompt, "You are an experienced travel advisor providing practical, actionable tips to help travelers have smooth and enjoyable journeys.");
  }

  async generateBudgetBreakdown(params: {
    destination: string;
    duration: string;
    travelStyle: 'budget' | 'mid-range' | 'luxury';
  }): Promise<AIResponse> {
    const prompt = `Create a detailed budget breakdown for a ${params.duration} trip to ${params.destination} for ${params.travelStyle} travelers.
    
    Include:
    - Flights (estimated range)
    - Accommodation (nightly rates and total)
    - Food and dining (daily estimates)
    - Transportation (local and inter-city)
    - Activities and attractions
    - Miscellaneous (insurance, SIM cards, souvenirs)
    - Total estimated budget
    - Money-saving tips specific to this destination
    
    Provide realistic ranges and practical advice for budget optimization.`;

    return this.generateContent(prompt, "You are a travel budget expert with knowledge of costs in destinations worldwide. Provide realistic, detailed budget breakdowns that help travelers plan financially.");
  }

  async chatResponse(userMessage: string, conversationHistory: Array<{role: string, content: string}> = []): Promise<AIResponse> {
    const apiKey = this.getApiKey();
    
    if (!apiKey) {
      const provider = this.getProvider();
      let providerName: string;
      let providerUrl: string;
      
      switch (provider) {
        case 'kimi':
          providerName = 'Kimi (Moonshot AI)';
          providerUrl = 'https://platform.moonshot.cn';
          break;
        case 'gemini':
          providerName = 'Gemini (Google)';
          providerUrl = 'https://makersuite.google.com/app/apikey';
          break;
        default:
          providerName = 'OpenAI';
          providerUrl = 'https://platform.openai.com/api-keys';
      }
      
      return {
        content: `🤖 I'd love to help you with travel planning! To enable my AI capabilities, please add your ${providerName} API key in the settings (click the gear icon in the header). You can get one from ${providerUrl}`,
        error: 'API key not set'
      };
    }

    const config = this.getApiConfig();

    // Handle Gemini API differently
    if (config.type === 'gemini') {
      return this.generateGeminiChatResponse(userMessage, conversationHistory, config, apiKey);
    }

    // OpenAI-compatible APIs (OpenAI, Kimi)
    const messages: Array<{role: string, content: string}> = [
      {
        role: 'system',
        content: 'You are an AI travel assistant for IndiGo Airlines. Help users with travel planning, flight bookings, destination recommendations, baggage policies, and general travel advice. Be friendly, helpful, and provide practical information. Use emojis to make responses engaging. If you cannot perform an action (like actual booking), explain what the user should do instead.'
      },
      ...conversationHistory,
      {
        role: 'user',
        content: userMessage
      }
    ];

    try {
      const response = await fetch(`${config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: config.model,
          messages: messages,
          max_tokens: 500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.error?.message || '';
        return this.handleApiError(response.status, errorMessage);
      }

      const data = await response.json();
      return {
        content: data.choices[0]?.message?.content || 'No response generated.'
      };
    } catch (error) {
      return {
        content: '',
        error: 'Network error. Please check your connection.'
      };
    }
  }

  private async generateGeminiChatResponse(
    userMessage: string,
    conversationHistory: Array<{role: string, content: string}>,
    config: { baseUrl: string; model: string; type: string },
    apiKey: string
  ): Promise<AIResponse> {
    try {
      // Build the conversation for Gemini
      let promptText = 'You are an AI travel assistant for IndiGo Airlines. Help users with travel planning, flight bookings, destination recommendations, baggage policies, and general travel advice. Be friendly, helpful, and provide practical information. Use emojis to make responses engaging.\n\n';
      
      // Add conversation history
      conversationHistory.forEach(msg => {
        promptText += `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
      });
      
      // Add current user message
      promptText += `User: ${userMessage}\nAssistant:`;

      const response = await fetch(
        `${config.baseUrl}/models/${config.model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: promptText
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 500,
            }
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = errorData.error?.message || '';
        
        if (response.status === 400 && errorMessage.includes('API key not valid')) {
          return {
            content: '',
            error: `Invalid Gemini API Key. Please check your API key:\n\n1. Verify you've selected Gemini as the AI provider in settings\n2. Copy the API key exactly from Google AI Studio\n3. Get a new key from https://makersuite.google.com/app/apikey\n\nCurrent provider: Gemini`
          };
        }
        
        if (response.status === 429) {
          return {
            content: '',
            error: 'Rate limit exceeded. Please wait a moment and try again.'
          };
        }
        
        return {
          content: '',
          error: errorData.error?.message || 'Failed to get response. Please check your API key.'
        };
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
      return { content };
    } catch (error) {
      return {
        content: '',
        error: 'Network error. Please check your connection.'
      };
    }
  }
}

export const aiService = new AIService();
