
/**
 * Botón Guardar Application
 * Guarda el nombre de usuario en localStorage y muestra un saludo personalizado
 */
class BotonGuardar {
    constructor() {
        this.nombreInput = document.getElementById('nombreInput');
        this.guardarBtn = document.getElementById('guardarBtn');
        this.saludoElemento = document.getElementById('saludo');

        this.init();
    }

    init() {
        this.guardarBtn.addEventListener('click', () => this.guardarNombre());
        this.nombreInput.addEventListener('input', (e) => this.formatearInput(e));
        this.nombreInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.mostrarSaludo();
    }

    guardarNombre() {
        let nombre = this.nombreInput.value.trim();
        if (nombre === '') {
            alert('Por favor, escribe un nombre válido.');
            return;
        }
        nombre = this.capitalizeWords(nombre);
        try {
            localStorage.setItem('nombreUsuario', nombre);
            this.mostrarSaludo();
        } catch (error) {
            console.error('Error guardando el nombre:', error);
            alert('No se pudo guardar el nombre. Verifica que las cookies estén habilitadas.');
        }
    }

    mostrarSaludo() {
        const nombreGuardado = localStorage.getItem('nombreUsuario');
        if (nombreGuardado) {
            this.saludoElemento.textContent = `¡Hola de nuevo, ${nombreGuardado}!`;
        } else {
            this.saludoElemento.textContent = '';
        }
    }

    formatearInput(e) {
        let valor = e.target.value;
        valor = this.capitalizeWords(valor);
        e.target.value = valor;
    }

    capitalizeWords(text) {
        return text.split(' ').map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }).join(' ');
    }

    handleKeyDown(e) {
        if (e.key === 'Enter') {
            this.guardarBtn.click();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.botonGuardar = new BotonGuardar();
});
