import streamlit as st
import pandas as pd
import plotly.express as px
import os
from dotenv import load_dotenv
from utils import fetch_weather_data, get_mistral_prediction

# Load environment variables
load_dotenv()

# API Keys
MISTRAL_KEY = os.getenv("MISTRAL_KEY")
WEATHER_KEY = os.getenv("WEATHER_KEY")

# Set page config
st.set_page_config(
    page_title="ClimaS - Narok Climate Intelligence",
    page_icon="🌱",
    layout="wide"
)

# Custom CSS for styling
st.markdown("""
<style>
    .main-header {
        font-size: 3rem;
        font-weight: 700;
        background: -webkit-linear-gradient(45deg, #4ade80, #3b82f6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-align: center;
        margin-bottom: 1rem;
    }
    .sub-header {
        font-size: 1.5rem;
        color: #6b7280;
        text-align: center;
        margin-bottom: 2rem;
    }
    .card {
        background-color: #ffffff;
        padding: 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
</style>
""", unsafe_allow_html=True)

# Data
climate_data = pd.DataFrame([
    {'month': 'Jan', 'temperature': 22, 'rainfall': 45, 'humidity': 65},
    {'month': 'Feb', 'temperature': 24, 'rainfall': 38, 'humidity': 62},
    {'month': 'Mar', 'temperature': 26, 'rainfall': 95, 'humidity': 70},
    {'month': 'Apr', 'temperature': 25, 'rainfall': 180, 'humidity': 75},
    {'month': 'May', 'temperature': 23, 'rainfall': 165, 'humidity': 78},
    {'month': 'Jun', 'temperature': 21, 'rainfall': 85, 'humidity': 72},
    {'month': 'Jul', 'temperature': 20, 'rainfall': 55, 'humidity': 68},
    {'month': 'Aug', 'temperature': 21, 'rainfall': 65, 'humidity': 70},
    {'month': 'Sep', 'temperature': 23, 'rainfall': 45, 'humidity': 67},
    {'month': 'Oct', 'temperature': 25, 'rainfall': 85, 'humidity': 69},
    {'month': 'Nov', 'temperature': 24, 'rainfall': 125, 'humidity': 73},
    {'month': 'Dec', 'temperature': 23, 'rainfall': 95, 'humidity': 68}
])

recommended_crops = [
    {
        'name': 'Drought-Resistant Sorghum',
        'suitability': 'High',
        'yield': '2.5-3.2 tons/ha',
        'reasons': ['Tolerates semi-arid conditions', 'Heat resistant', 'Short growing season'],
        'risks': ['Market price volatility', 'Bird damage']
    },
    {
        'name': 'Climate-Smart Maize',
        'suitability': 'Medium',
        'yield': '3.5-4.8 tons/ha',
        'reasons': ['Improved varieties', 'Good market demand'],
        'risks': ['Water stress', 'Temperature extremes']
    },
    {
        'name': 'Cassava',
        'suitability': 'High',
        'yield': '12-18 tons/ha',
        'reasons': ['Excellent drought tolerance', 'Food security crop'],
        'risks': ['Processing requirements', 'Pest management']
    },
    {
        'name': 'Cowpeas (Kunde)',
        'suitability': 'High',
        'yield': '0.8-1.5 tons/ha',
        'reasons': ['Nitrogen fixation', 'Drought tolerant'],
        'risks': ['Aphid damage', 'Storage challenges']
    },
    {
        'name': 'Sunflower',
        'suitability': 'Medium',
        'yield': '1.2-2.0 tons/ha',
        'reasons': ['Drought tolerant', 'Good for crop rotation'],
        'risks': ['Bird damage', 'Market access']
    }
]

# Header
st.markdown('<h1 class="main-header">Climate Intelligence for Narok County</h1>', unsafe_allow_html=True)
st.markdown('<p class="sub-header">AI-powered climate predictions and smart farming recommendations tailored for Narok County</p>', unsafe_allow_html=True)

# AI Prediction Section
st.header("🤖 AI-Powered Climate Intelligence")
col1, col2 = st.columns([1, 2])

with col1:
    horizon = st.selectbox(
        "Select Prediction Horizon",
        ["1 Year", "2 Years", "3 Years", "6 Years", "10 Years"]
    )
    generate_btn = st.button("Generate Prediction", type="primary")

prediction_container = st.empty()

if generate_btn:
    if not MISTRAL_KEY or not WEATHER_KEY:
        st.error("API keys are missing. Please check your .env file.")
    else:
        with st.spinner("Fetching weather data and generating prediction..."):
            weather_data = fetch_weather_data(WEATHER_KEY)
            if weather_data:
                prediction = get_mistral_prediction(
                    MISTRAL_KEY,
                    weather_data,
                    horizon.split()[0]
                )

                # Show current weather used for prediction
                st.info(f"Based on current conditions: {weather_data['temperature']}°C, {weather_data['humidity']}% Humidity")

                st.markdown("### AI Analysis")
                st.write(prediction)
            else:
                st.error("Failed to fetch weather data. Please check your connection or API key.")

st.markdown("---")

# Dashboard Section
st.header("📊 Current Climate Overview")

# We fetch live data if possible for the cards, otherwise we could show placeholders
# Let's fetch live data on load for the dashboard part, or use cached.
# For simplicity, let's fetch it once on load.

@st.cache_data(ttl=600)
def get_dashboard_weather():
    if WEATHER_KEY:
        return fetch_weather_data(WEATHER_KEY)
    return None

dashboard_weather = get_dashboard_weather()

m1, m2, m3, m4 = st.columns(4)

if dashboard_weather:
    m1.metric("Temperature", f"{dashboard_weather['temperature']} °C", "1.2°C")
    m2.metric("Humidity", f"{dashboard_weather['humidity']} %", "Normal")
    m3.metric("Pressure", f"{dashboard_weather['pressure']} hPa", "")
    m4.metric("Wind Speed", f"{dashboard_weather['windSpeed']} m/s", "2.1 m/s")
else:
    m1.metric("Temperature", "--", "--")
    m2.metric("Humidity", "--", "--")
    m3.metric("Pressure", "--", "--")
    m4.metric("Wind Speed", "--", "--")

st.markdown("---")

# Charts Section
st.header("📈 Historical Climate Trends")

tab1, tab2, tab3 = st.tabs(["Temperature", "Rainfall", "Humidity"])

with tab1:
    fig_temp = px.line(climate_data, x='month', y='temperature', title='Temperature Trends (°C)', markers=True)
    fig_temp.update_traces(line_color='#ef4444')
    st.plotly_chart(fig_temp, use_container_width=True)

with tab2:
    fig_rain = px.area(climate_data, x='month', y='rainfall', title='Rainfall Patterns (mm)', markers=True)
    fig_rain.update_traces(line_color='#3b82f6')
    st.plotly_chart(fig_rain, use_container_width=True)

with tab3:
    fig_hum = px.line(climate_data, x='month', y='humidity', title='Humidity Levels (%)', markers=True)
    fig_hum.update_traces(line_color='#10b981')
    st.plotly_chart(fig_hum, use_container_width=True)

st.markdown("---")

# Crop Recommendations
st.header("🌾 Smart Agriculture Insights")
st.write("Climate-Smart Crop Recommendations for Narok County (2025-2030)")

for crop in recommended_crops:
    with st.expander(f"{crop['name']} - {crop['suitability']} Suitability"):
        c1, c2 = st.columns(2)
        with c1:
            st.markdown(f"**Expected Yield:** {crop['yield']}")
            st.markdown("**✓ Advantages:**")
            for reason in crop['reasons']:
                st.markdown(f"- {reason}")
        with c2:
            st.markdown("**⚠ Risk Factors:**")
            for risk in crop['risks']:
                st.markdown(f"- {risk}")

st.markdown("---")
st.caption("ClimaS - Empowering Climate-Smart Agriculture Through AI for Narok County")
