// SCRIPT DE BIENVENIDA CON VENTANA EMERGENTE
window.addEventListener('load', function() {
    // Verificar si ya hay un nombre guardado
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        document.getElementById('welcome-message').textContent = `¡Bienvenido/a ${savedName}!`;
        return;
    }

    // Crear ventana emergente
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <h2>🎉 ¡Bienvenido/a!</h2>
        <p>Por favor, ingresa tu nombre y apellido para personalizar tu experiencia:</p>
        <input type="text" id="userNameInput" class="modal-input" placeholder="Ej: María González" maxlength="50">
        <button id="submitName" class="modal-btn">Ingresar al Proyecto</button>
        <p style="margin-top: 15px; font-size: 0.9em; color: #95a5a6;">
            Tu nombre se guardará localmente en tu navegador
        </p>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Enfocar el input automáticamente
    const nameInput = document.getElementById('userNameInput');
    nameInput.focus();

    // Manejar el envío del nombre
    document.getElementById('submitName').addEventListener('click', handleNameSubmit);
    
    // También permitir enviar con Enter
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleNameSubmit();
        }
    });

    function handleNameSubmit() {
        const userName = nameInput.value.trim();
        
        if (userName && userName.length >= 2) {
            // Guardar en localStorage
            localStorage.setItem('userName', userName);
            
            // Actualizar mensaje de bienvenida
            document.getElementById('welcome-message').textContent = `¡Bienvenido/a ${userName}!`;
            
            // Remover ventana emergente con animación
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
            
        } else {
            // Mostrar error
            if (!nameInput.classList.contains('error')) {
                nameInput.classList.add('error');
                nameInput.style.borderColor = '#e74c3c';
                nameInput.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
                
                const errorMsg = document.createElement('p');
                errorMsg.textContent = 'Por favor, ingresa tu nombre y apellido (mínimo 2 caracteres)';
                errorMsg.style.color = '#e74c3c';
                errorMsg.style.marginTop = '10px';
                errorMsg.style.fontSize = '0.9em';
                
                modalContent.appendChild(errorMsg);
                
                setTimeout(() => {
                    nameInput.classList.remove('error');
                    nameInput.style.borderColor = '';
                    nameInput.style.boxShadow = '';
                    if (modalContent.contains(errorMsg)) {
                        modalContent.removeChild(errorMsg);
                    }
                }, 3000);
            }
            nameInput.focus();
        }
    }
});