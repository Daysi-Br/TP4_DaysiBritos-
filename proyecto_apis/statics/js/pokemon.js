async function getPokemon() {
    const pokemon = document.getElementById('pokemonInput').value.trim().toLowerCase();
    const resultDiv = document.getElementById('pokemonResult');
    
    if (!pokemon) {
        alert('Por favor, ingresa un nombre o ID de Pokémon');
        return;
    }

    // Mostrar loading
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.2em;">Buscando Pokémon...</p>
            <div class="loading-spinner"></div>
        </div>
    `;
    resultDiv.style.display = 'block';

    try {
        // Usando PokéAPI real
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        
        if (!response.ok) {
            throw new Error('⚡ Pokémon no encontrado. Verifica el nombre o ID.');
        }
        
        const data = await response.json();
        
        // Función para obtener color según el tipo
        function getTypeColor(type) {
            const colors = {
                'normal': '#A8A878', 'fire': '#F08030', 'water': '#6890F0', 'electric': '#F8D030',
                'grass': '#78C850', 'ice': '#98D8D8', 'fighting': '#C03028', 'poison': '#A040A0',
                'ground': '#E0C068', 'flying': '#A890F0', 'psychic': '#F85888', 'bug': '#A8B820',
                'rock': '#B8A038', 'ghost': '#705898', 'dragon': '#7038F8', 'dark': '#705848',
                'steel': '#B8B8D0', 'fairy': '#EE99AC'
            };
            return colors[type] || '#68A090';
        }
        
        // Mostrar resultados
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: #2c3e50; margin-bottom: 5px;">${data.name.charAt(0).toUpperCase() + data.name.slice(1)}</h3>
                <p style="color: #7f8c8d; margin-bottom: 20px;">#${data.id}</p>
                <img src="${data.sprites.other['official-artwork'].front_default || data.sprites.front_default}" 
                     alt="${data.name}" 
                     style="max-width: 250px; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); padding: 25px; border-radius: 50%; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
            </div>
            
            <div class="result-grid">
                <div class="result-item">
                    <strong>🔢 ID:</strong> ${data.id}
                </div>
                <div class="result-item">
                    <strong>📏 Altura:</strong> ${data.height / 10} m
                </div>
                <div class="result-item">
                    <strong>⚖️ Peso:</strong> ${data.weight / 10} kg
                </div>
                <div class="result-item">
                    <strong>🎨 Tipos:</strong> 
                    ${data.types.map(type => `
                        <span style="background: ${getTypeColor(type.type.name)}; color: white; padding: 5px 12px; border-radius: 15px; font-size: 0.9em; margin: 0 3px; display: inline-block;">
                            ${type.type.name.toUpperCase()}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <div class="result-item">
                <strong>💪 Habilidades:</strong> 
                ${data.abilities.map(ability => ability.ability.name).join(', ')}
            </div>
            
            <div style="margin: 25px 0;">
                <strong>📊 Estadísticas Base:</strong>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 15px;">
                    ${data.stats.map(stat => `
                        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px; border-radius: 8px; text-align: center;">
                            <div style="font-size: 0.8em; opacity: 0.9;">${stat.stat.name.replace('-', ' ')}</div>
                            <div style="font-weight: bold; font-size: 1.2em;">${stat.base_stat}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 10px; text-align: center;">
                <strong>🎮 Experiencia Base:</strong> ${data.base_experience || 'N/A'}
            </div>
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div style="text-align: center; color: #e74c3c;">
                <div style="font-size: 4em;">⚠️</div>
                <h3>Error al buscar Pokémon</h3>
                <p style="font-size: 1.1em; margin: 15px 0;">${error.message}</p>
            </div>
            <div style="margin-top: 25px; padding: 20px; background: #fff3cd; border-radius: 10px;">
                <h4 style="color: #856404; margin-bottom: 15px;">💡 Para probar el funcionamiento:</h4>
                <p style="margin: 8px 0;">• Busca por nombre: "pikachu", "charizard", "eevee"</p>
                <p style="margin: 8px 0;">• O por ID numérico: "25" (Pikachu), "6" (Charizard), "133" (Eevee)</p>
                <p style="margin: 8px 0; font-size: 0.9em; color: #666;">⚡ Hay más de 1000 Pokémon disponibles</p>
            </div>
        `;
    }
}

// Permitir buscar con Enter
document.getElementById('pokemonInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getPokemon();
    }
});