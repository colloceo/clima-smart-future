# ClimaS - Climate Intelligence for Narok County

## Project Overview
This is a **Streamlit** Python application that provides climate predictions and agricultural insights for Narok County. It replaces the previous React application.

## Setup Instructions

1.  **Install Python:** Ensure you have Python installed.
2.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
3.  **Environment Variables:**
    The `.env` file should contain your API keys:
    ```
    MISTRAL_KEY=your_mistral_key
    WEATHER_KEY=your_openweather_key
    ```
    *(Note: A `.env` file has been pre-configured for this environment.)*

4.  **Run the Application:**
    ```bash
    streamlit run main.py
    ```

## Features
- **Real-time Weather:** Fetches current weather data for Narok County.
- **AI Predictions:** Uses Mistral AI to forecast climate trends and farming advice.
- **Data Visualization:** Interactive charts for temperature, rainfall, and humidity.
- **Smart Agriculture:** Crop recommendations tailored to the region.

## Legacy Code
The previous React/Vite codebase has been moved to the `legacy_src/` directory.
