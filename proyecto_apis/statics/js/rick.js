async function getCharacter() {
    const characterId = document.getElementById('characterInput').value.trim();
    const resultDiv = document.getElementById('characterResult');
    
    if (!characterId) {
        alert('Por favor, ingresa un ID de personaje');
        return;
    }

    if (characterId < 1 || characterId > 826) {
        alert('Por favor, ingresa un ID entre 1 y 826');
        return;
    }

    // Mostrar loading
    resultDiv.innerHTML = `
        <div style="text-align: center;">
            <p style="font-size: 1.2em;">Buscando en el multiverso...</p>
            <div class="loading-spinner"></div>
        </div>
    `;
    resultDiv.style.display = 'block';

    try {
        // Usando Rick and Morty API real
        const response = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
        
        if (!response.ok) {
            throw new Error('👽 Personaje no encontrado en el multiverso');
        }
        
        const data = await response.json();
        
        // Determinar color según el estado
        let statusColor = '#27ae60'; // vivo - verde
        if (data.status === 'Dead') statusColor = '#e74c3c'; // muerto - rojo
        if (data.status === 'unknown') statusColor = '#95a5a6'; // desconocido - gris
        
        // Determinar icono según el género
        let genderIcon = '⚧️';
        if (data.gender === 'Male') genderIcon = '♂️';
        if (data.gender === 'Female') genderIcon = '♀️';
        
        // Mostrar resultados
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: #2c3e50; margin-bottom: 15px;">${data.name}</h3>
                <img src="${data.image}" alt="${data.name}" 
                     style="max-width: 300px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
            </div>
            
            <div class="result-grid">
                <div class="result-item">
                    <strong>🆔 ID:</strong> ${data.id}
                </div>
                <div class="result-item">
                    <strong>📊 Estado:</strong> 
                    <span style="color: ${statusColor}; font-weight: bold; padding: 5px 15px; background: ${statusColor}20; border-radius: 20px; border: 2px solid ${statusColor};">
                        ${data.status}
                    </span>
                </div>
                <div class="result-item">
                    <strong>🧬 Especie:</strong> ${data.species}
                </div>
                <div class="result-item">
                    <strong>${genderIcon} Género:</strong> ${data.gender}
                </div>
                <div class="result-item">
                    <strong>📍 Origen:</strong> ${data.origin.name}
                </div>
                <div class="result-item">
                    <strong>🗺️ Ubicación:</strong> ${data.location.name}
                </div>
            </div>
            
            <div style="margin: 25px 0;">
                <strong>📺 Episodios (${data.episode.length}):</strong>
                <div style="max-height: 150px; overflow-y: auto; margin-top: 15px; padding: 15px; background: #f8f9fa; border-radius: 10px; border: 1px solid #e9ecef;">
                    <div style="display: flex; flex-wrap: wrap; gap: 5px;">
                        ${data.episode.slice(0, 20).map(episode => {
                            const epNumber = episode.split('/').pop();
                            return `<span style="background: #3498db; color: white; padding: 4px 8px; border-radius: 5px; font-size: 0.8em; cursor: pointer;" title="Episodio ${epNumber}">${epNumber}</span>`;
                        }).join('')}
                        ${data.episode.length > 20 ? `<br><small style="color: #666; margin-top: 10px; display: block;">... y ${data.episode.length - 20} episodios más</small>` : ''}
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 10px; text-align: center;">
                <strong>🕐 Creado en la base de datos:</strong> ${new Date(data.created).toLocaleDateString('es-ES', { 
                    year: 'numeric', month: 'long', day: 'numeric' 
                })}
            </div>
        `;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div style="text-align: center; color: #e74c3c;">
                <div style="font-size: 4em;">⚠️</div>
                <h3>Error en el multiverso</h3>
                <p style="font-size: 1.1em; margin: 15px 0;">${error.message}</p>
            </div>
            <div style="margin-top: 25px; padding: 20px; background: #fff3cd; border-radius: 10px;">
                <h4 style="color: #856404; margin-bottom: 15px;">💡 Para probar el funcionamiento:</h4>
                <p style="margin: 8px 0;">• Ingresa cualquier número del 1 al 826</p>
                <p style="margin: 8px 0;">• IDs populares: 1 (Rick), 2 (Morty), 3 (Summer), 4 (Beth), 5 (Jerry)</p>
                <p style="margin: 8px 0; font-size: 0.9em; color: #666;">👽 Explora los 826 personajes del multiverso</p>
            </div>
        `;
    }
}

// Permitir buscar con Enter
document.getElementById('characterInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getCharacter();
    }
});