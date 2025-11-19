// API KEY DE OPENWEATHERMAP - ¡REEMPLAZA ESTA CLAVE CON TU API KEY REAL!
const API_KEY = 'PEGA_AQUI_TU_API_KEY_DE_OPENWEATHERMAP';

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const resultDiv = document.getElementById('weatherResult');
    
    if (!city) {
        alert('Por favor, ingresa una ciudad');
        return;
    }

    // Mostrar loading
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.2em;">Buscando información del clima en <strong>${city}</strong>...</p>
            <div class="loading-spinner"></div>
        </div>
    `;
    resultDiv.style.display = 'block';

    try {
        // VERIFICAR SI LA API KEY ESTÁ CONFIGURADA
        if (API_KEY === 'a3c7e54b9726793ca178f8689a24c7cd') {
            throw new Error('API Key no configurada. Contacta al administrador.');
        }

        // Usando OpenWeatherMap API real
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&lang=es`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('🏙️ Ciudad no encontrada. Verifica el nombre.');
            } else if (response.status === 401) {
                throw new Error('🔑 Error de API Key. Verifica tu clave de OpenWeatherMap.');
            } else {
                throw new Error('❌ Error al obtener datos del clima');
            }
        }
        
        const data = await response.json();
        
        // Determinar icono según el clima
        const weatherIcon = getWeatherIcon(data.weather[0].main);
        
        // Mostrar resultados
        resultDiv.innerHTML = `
            <div style="text-align: center; margin-bottom: 25px;">
                <div style="font-size: 4em; margin-bottom: 10px;">${weatherIcon}</div>
                <h3 style="color: #2c3e50; margin-bottom: 5px;">Clima en ${data.name}, ${data.sys.country}</h3>
                <p style="color: #7f8c8d; font-size: 1.1em;">${data.weather[0].description}</p>
            </div>
            
            <div class="result-grid">
                <div class="result-item">
                    <strong>🌡️ Temperatura:</strong> ${Math.round(data.main.temp)}°C
                </div>
                <div class="result-item">
                    <strong>🤔 Sensación:</strong> ${Math.round(data.main.feels_like)}°C
                </div>
                <div class="result-item">
                    <strong>💧 Humedad:</strong> ${data.main.humidity}%
                </div>
                <div class="result-item">
                    <strong>💨 Viento:</strong> ${data.wind.speed} m/s
                </div>
                <div class="result-item">
                    <strong>📊 Presión:</strong> ${data.main.pressure} hPa
                </div>
                <div class="result-item">
                    <strong>👁️ Visibilidad:</strong> ${(data.visibility / 1000).toFixed(1)} km
                </div>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 10px; text-align: center;">
                <strong>🕐 Última actualización:</strong> ${new Date().toLocaleString('es-ES')}
            </div>
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div style="text-align: center; color: #e74c3c;">
                <div style="font-size: 4em;">⚠️</div>
                <h3>Error al obtener datos</h3>
                <p style="font-size: 1.1em; margin: 15px 0;">${error.message}</p>
            </div>
            <div style="margin-top: 25px; padding: 20px; background: #fff3cd; border-radius: 10px;">
                <h4 style="color: #856404; margin-bottom: 15px;">💡 Para probar el funcionamiento:</h4>
                <p style="margin: 8px 0;">• Busca ciudades como: "London", "New York", "Tokyo"</p>
                <p style="margin: 8px 0;">• O ciudades en español: "Madrid", "Buenos Aires", "Lima"</p>
                <p style="margin: 8px 0; font-size: 0.9em; color: #666;">🔑 Recuerda: Necesitas una API Key válida de OpenWeatherMap</p>
            </div>
        `;
    }
}

function getWeatherIcon(weatherMain) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌁',
        'Smoke': '💨',
        'Haze': '😶‍🌫️'
    };
    return icons[weatherMain] || '🌤️';
}

// Permitir buscar con Enter
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Agregar estilos para el grid de resultados
const style = document.createElement('style');
style.textContent = `
    .result-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 15px;
        margin: 20px 0;
    }
`;
document.head.appendChild(style);