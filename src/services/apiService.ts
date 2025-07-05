
interface WeatherData {
  temperature: number;
  humidity: number;
  pressure: number;
  weather: string;
  windSpeed: number;
}

interface MistralResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

export const fetchWeatherData = async (apiKey: string, location: string = "Narok,KE"): Promise<WeatherData | null> => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Weather API request failed');
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    
    return {
      temperature: data.main.temp,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      weather: data.weather[0].description,
      windSpeed: data.wind.speed
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
};

export const getMistralPrediction = async (apiKey: string, weatherData: WeatherData, timeHorizon: string): Promise<string> => {
  try {
    const prompt = `Based on the current weather conditions in Narok County, Kenya:
- Temperature: ${weatherData.temperature}°C
- Humidity: ${weatherData.humidity}%
- Pressure: ${weatherData.pressure} hPa
- Weather: ${weatherData.weather}
- Wind Speed: ${weatherData.windSpeed} m/s

Provide a ${timeHorizon}-year climate prediction for Narok County and recommend:
1. Suitable crops for the predicted climate conditions
2. Farming activities and best practices
3. Risk mitigation strategies

Please be specific to Kenya's agricultural context and Narok County's semi-arid climate.`;

    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [
          {
            role: 'system',
            content: 'You are an agricultural climate expert specializing in Kenyan farming practices and climate adaptation strategies.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      }),
    });

    if (!response.ok) {
      throw new Error('Mistral API request failed');
    }

    const data: MistralResponse = await response.json();
    console.log('Mistral AI response received:', data);
    
    return data.choices[0]?.message?.content || 'No prediction available';
  } catch (error) {
    console.error('Error calling Mistral AI:', error);
    return 'Error generating prediction. Please check your API key and try again.';
  }
};
