import requests
import json

def fetch_weather_data(api_key, location="Narok,KE"):
    """
    Fetches current weather data from OpenWeatherMap.
    """
    try:
        url = f"https://api.openweathermap.org/data/2.5/weather?q={location}&appid={api_key}&units=metric"
        response = requests.get(url)
        response.raise_for_status()

        data = response.json()

        return {
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "pressure": data["main"]["pressure"],
            "weather": data["weather"][0]["description"],
            "windSpeed": data["wind"]["speed"]
        }
    except Exception as e:
        print(f"Error fetching weather data: {e}")
        return None

def get_mistral_prediction(api_key, weather_data, time_horizon):
    """
    Get AI prediction from Mistral AI.
    """
    try:
        prompt = f"""Based on the current weather conditions in Narok County, Kenya:
- Temperature: {weather_data['temperature']}°C
- Humidity: {weather_data['humidity']}%
- Pressure: {weather_data['pressure']} hPa
- Weather: {weather_data['weather']}
- Wind Speed: {weather_data['windSpeed']} m/s

Provide a {time_horizon}-year climate prediction for Narok County and recommend:
1. Suitable crops for the predicted climate conditions
2. Farming activities and best practices
3. Risk mitigation strategies

Please be specific to Kenya's agricultural context and Narok County's semi-arid climate."""

        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }

        payload = {
            "model": "mistral-small-latest",
            "messages": [
                {
                    "role": "system",
                    "content": "You are an agricultural climate expert specializing in Kenyan farming practices and climate adaptation strategies."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            "temperature": 0.3,
            "max_tokens": 1000
        }

        response = requests.post(
            "https://api.mistral.ai/v1/chat/completions",
            headers=headers,
            json=payload
        )
        response.raise_for_status()

        data = response.json()
        return data["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"Error calling Mistral AI: {e}")
        return "Error generating prediction. Please check your API key and try again."
