async function getCountry() {
    const country = document.getElementById('countryInput').value.trim();
    const resultDiv = document.getElementById('countryResult');
    
    if (!country) {
        alert('Por favor, ingresa un país');
        return;
    }

    // Mostrar loading
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.2em;">Buscando información de <strong>${country}</strong>...</p>
            <div class="loading-spinner"></div>
        </div>
    `;
    resultDiv.style.display = 'block';

    try {
        // Usando REST Countries API real
        const response = await fetch(`https://restcountries.com/v3.1/name/${country}?fullText=true`);
        
        if (!response.ok) {
            throw new Error('🌍 País no encontrado. Verifica el nombre.');
        }
        
        const data = await response.json();
        const countryData = data[0];
        
        // Mostrar resultados
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: #2c3e50; margin-bottom: 5px;">${countryData.name.common}</h3>
                <p style="color: #7f8c8d; margin-bottom: 20px; font-style: italic;">${countryData.name.official}</p>
                <img src="${countryData.flags.png}" alt="Bandera de ${countryData.name.common}" 
                     style="max-width: 250px; border: 2px solid #ddd; border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.15);">
            </div>
            
            <div class="result-grid">
                <div class="result-item">
                    <strong>🏛️ Capital:</strong> ${countryData.capital ? countryData.capital[0] : 'No disponible'}
                </div>
                <div class="result-item">
                    <strong>👥 Población:</strong> ${countryData.population.toLocaleString()} habitantes
                </div>
                <div class="result-item">
                    <strong>🗺️ Región:</strong> ${countryData.region}
                </div>
                <div class="result-item">
                    <strong>🌐 Subregión:</strong> ${countryData.subregion || 'No disponible'}
                </div>
                <div class="result-item">
                    <strong>🗣️ Idioma(s):</strong> ${countryData.languages ? Object.values(countryData.languages).join(', ') : 'No disponible'}
                </div>
                <div class="result-item">
                    <strong>💰 Moneda:</strong> ${countryData.currencies ? Object.values(countryData.currencies).map(curr => `${curr.name} (${curr.symbol})`).join(', ') : 'No disponible'}
                </div>
            </div>
            
            <div class="result-item">
                <strong>🧭 Zona Horaria:</strong> ${countryData.timezones ? countryData.timezones[0] : 'No disponible'}
            </div>
            
            ${countryData.coatOfArms?.png ? `
            <div style="text-align: center; margin: 25px 0;">
                <strong>🎨 Escudo de Armas:</strong><br>
                <img src="${countryData.coatOfArms.png}" alt="Escudo de ${countryData.name.common}" 
                     style="max-width: 120px; margin-top: 15px; border: 1px solid #ddd; border-radius: 5px; padding: 10px; background: white;">
            </div>
            ` : ''}
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 10px; text-align: center;">
                <strong>🌍 Códigos:</strong> ${countryData.cca2} | ${countryData.cca3} | ${countryData.cioc || 'N/A'}
            </div>
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div style="text-align: center; color: #e74c3c;">
                <div style="font-size: 4em;">⚠️</div>
                <h3>Error al buscar el país</h3>
                <p style="font-size: 1.1em; margin: 15px 0;">${error.message}</p>
            </div>
            <div style="margin-top: 25px; padding: 20px; background: #fff3cd; border-radius: 10px;">
                <h4 style="color: #856404; margin-bottom: 15px;">💡 Para probar el funcionamiento:</h4>
                <p style="margin: 8px 0;">• Busca países en inglés: "Spain", "France", "Japan"</p>
                <p style="margin: 8px 0;">• O en español: "Argentina", "México", "Colombia"</p>
                <p style="margin: 8px 0; font-size: 0.9em; color: #666;">🌐 Usa el nombre completo del país para mejores resultados</p>
            </div>
        `;
    }
}

// Permitir buscar con Enter
document.getElementById('countryInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getCountry();
    }
});