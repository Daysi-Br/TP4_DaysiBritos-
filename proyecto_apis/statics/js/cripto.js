async function getCrypto() {
    const cryptoId = document.getElementById('cryptoSelect').value;
    const resultDiv = document.getElementById('cryptoResult');
    
    if (!cryptoId) {
        alert('Por favor, selecciona una criptomoneda');
        return;
    }

    // Mostrar loading
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.2em;">Obteniendo datos del mercado...</p>
            <div class="loading-spinner"></div>
        </div>
    `;
    resultDiv.style.display = 'block';

    try {
        // Usando CoinGecko API real
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${cryptoId}`);
        
        if (!response.ok) {
            throw new Error('💰 Error al obtener datos de la criptomoneda');
        }
        
        const data = await response.json();
        const usd = data.market_data.current_price.usd;
        const change24h = data.market_data.price_change_percentage_24h;
        const marketCap = data.market_data.market_cap.usd;
        const volume24h = data.market_data.total_volume.usd;
        
        // Determinar color según el cambio
        const changeColor = change24h >= 0 ? '#27ae60' : '#e74c3c';
        const changeSymbol = change24h >= 0 ? '📈' : '📉';
        
        // Formatear números grandes
        function formatLargeNumber(num) {
            if (num >= 1e12) {
                return '$' + (num / 1e12).toFixed(2) + 'T';
            }
            if (num >= 1e9) {
                return '$' + (num / 1e9).toFixed(2) + 'B';
            }
            if (num >= 1e6) {
                return '$' + (num / 1e6).toFixed(2) + 'M';
            }
            if (num >= 1e3) {
                return '$' + (num / 1e3).toFixed(2) + 'K';
            }
            return '$' + num.toFixed(2);
        }
        
        // Mostrar resultados
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: #2c3e50; margin-bottom: 10px;">${data.name} (${data.symbol.toUpperCase()})</h3>
                <img src="${data.image.large}" alt="${data.name}" 
                     style="max-width: 120px; border-radius: 50%; box-shadow: 0 6px 20px rgba(0,0,0,0.2); margin-bottom: 20px;">
            </div>
            
            <div style="text-align: center; margin: 25px 0; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 15px; box-shadow: 0 8px 25px rgba(0,0,0,0.2);">
                <div style="font-size: 1em; opacity: 0.9; margin-bottom: 8px;">Precio Actual (USD)</div>
                <div style="font-size: 2.2em; font-weight: bold; margin-bottom: 5px;">$${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</div>
                <div style="font-size: 1.1em;">
                    ${changeSymbol} 
                    <span style="color: ${changeColor}; font-weight: bold;">
                        ${change24h.toFixed(2)}%
                    </span>
                    (24h)
                </div>
            </div>
            
            <div class="result-grid">
                <div class="result-item">
                    <strong>🏦 Market Cap:</strong> ${formatLargeNumber(marketCap)}
                </div>
                <div class="result-item">
                    <strong>📊 Volumen 24h:</strong> ${formatLargeNumber(volume24h)}
                </div>
                <div class="result-item">
                    <strong>🪙 Ranking:</strong> #${data.market_cap_rank}
                </div>
                <div class="result-item">
                    <strong>💰 Precio más alto 24h:</strong> $${data.market_data.high_24h.usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div class="result-item">
                    <strong>💸 Precio más bajo 24h:</strong> $${data.market_data.low_24h.usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div class="result-item">
                    <strong>🔄 Suministro Circulante:</strong> ${data.market_data.circulating_supply ? data.market_data.circulating_supply.toLocaleString() + ' ' + data.symbol.toUpperCase() : 'N/A'}
                </div>
            </div>
            
            <div style="margin: 25px 0;">
                <strong>📈 Cambios de Precio:</strong>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 15px; text-align: center;">
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; border: 1px solid #e9ecef;">
                        <div style="font-size: 0.8em; color: #666;">1h</div>
                        <div style="color: ${data.market_data.price_change_percentage_1h_in_currency.usd >= 0 ? '#27ae60' : '#e74c3c'}; font-weight: bold; font-size: 1.1em;">
                            ${(data.market_data.price_change_percentage_1h_in_currency.usd || 0).toFixed(2)}%
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; border: 1px solid #e9ecef;">
                        <div style="font-size: 0.8em; color: #666;">24h</div>
                        <div style="color: ${changeColor}; font-weight: bold; font-size: 1.1em;">
                            ${change24h.toFixed(2)}%
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; border: 1px solid #e9ecef;">
                        <div style="font-size: 0.8em; color: #666;">7d</div>
                        <div style="color: ${data.market_data.price_change_percentage_7d_in_currency.usd >= 0 ? '#27ae60' : '#e74c3c'}; font-weight: bold; font-size: 1.1em;">
                            ${(data.market_data.price_change_percentage_7d_in_currency.usd || 0).toFixed(2)}%
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; border: 1px solid #e9ecef;">
                        <div style="font-size: 0.8em; color: #666;">30d</div>
                        <div style="color: ${data.market_data.price_change_percentage_30d_in_currency.usd >= 0 ? '#27ae60' : '#e74c3c'}; font-weight: bold; font-size: 1.1em;">
                            ${(data.market_data.price_change_percentage_30d_in_currency.usd || 0).toFixed(2)}%
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 10px; text-align: center;">
                <strong>⏰ Última actualización:</strong> ${new Date(data.last_updated).toLocaleString('es-ES')}
            </div>
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div style="text-align: center; color: #e74c3c;">
                <div style="font-size: 4em;">⚠️</div>
                <h3>Error de conexión</h3>
                <p style="font-size: 1.1em; margin: 15px 0;">${error.message}</p>
                <p style="font-size: 0.9em; color: #666;">Puede que la API esté temporalmente no disponible</p>
            </div>
            <div style="margin-top: 25px; padding: 20px; background: #fff3cd; border-radius: 10px;">
                <h4 style="color: #856404; margin-bottom: 15px;">💡 Para probar el funcionamiento:</h4>
                <p style="margin: 8px 0;">• Selecciona cualquier criptomoneda de la lista</p>
                <p style="margin: 8px 0;">• Las más populares: Bitcoin, Ethereum, Cardano, Dogecoin</p>
                <p style="margin: 8px 0; font-size: 0.9em; color: #666;">💰 Datos en tiempo real del mercado</p>
            </div>
        `;
    }
}

// Cargar algunas criptomonedas al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('API de Criptomonedas cargada correctamente');
});