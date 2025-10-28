document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.content-btn');
    const sections = document.querySelectorAll('.content-section');
    
    // Load initial content for "Carrera Musical"
    loadContent('carrera', 'carrera.txt');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            
            // Update active button
            buttons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
            
            // Load content if it's not the default section
            if (targetId !== 'biografia') {
                loadContent(targetId, `${targetId}.txt`);
            }
        });
    });
    
    function loadContent(sectionId, filePath) {
        const section = document.getElementById(sectionId);
        
        // Create and show loading indicator
        const loadingHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Cargando información...</p>
            </div>
        `;
        section.innerHTML = loadingHTML;
        
        // Create AJAX request
        const xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function() {
            if (this.readyState === 4) {
                if (this.status === 200) {
                    section.innerHTML = this.responseText;
                } else {
                    section.innerHTML = `
                        <div class="error">
                            <h2>Error al cargar el contenido</h2>
                            <p>No se pudo cargar la información solicitada. Por favor, intente nuevamente.</p>
                        </div>
                    `;
                }
            }
        };
        
        xhr.open('GET', filePath, true);
        xhr.send();
    }
});