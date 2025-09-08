/**
 * Color Favorites Application
 * Manages favorite colors with localStorage persistence and validation
 */
class ColorApp {
    constructor() {
        this.storageKey = "coloresFavoritos";
        this.colorInput = document.getElementById("colorInput");
        this.addColorBtn = document.getElementById("addColorBtn");
        this.colorList = document.getElementById("colorList");
        this.feedbackElement = document.getElementById("color-feedback");

        // Valid colors list
        this.validColors = [
            "rojo", "verde", "azul", "amarillo", "negro", "blanco", "gris", "naranja",
            "morado", "rosa", "café", "violeta", "celeste", "turquesa", "lila", "beige",
            "fucsia", "magenta", "salmon", "mostaza", "ocre", "bordo", "caqui", "marfil"
        ];

        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        try {
            this.addColorBtn.addEventListener("click", () => this.addColor());
            this.colorInput.addEventListener("input", () => this.updateInputPreview());
            this.colorInput.addEventListener("keydown", (e) => this.handleKeyDown(e));
            this.loadColors();
        } catch (error) {
            console.error("Error initializing ColorApp:", error);
            this.showFeedback("Error al inicializar la aplicación", "error");
        }
    }

    /**
     * Update input preview with color background
     */
    updateInputPreview() {
        const color = this.colorInput.value.trim().toLowerCase();
        if (color === "") {
            this.resetInputStyles();
            return;
        }
        if (this.isValidSpanishColor(color)) {
            this.colorInput.style.backgroundColor = color;
            this.colorInput.style.color = this.getContrastColor(color);
            this.showFeedback("Color válido", "success");
        } else {
            this.resetInputStyles();
            this.showFeedback("Color no válido", "warning");
        }
    }

    /**
     * Calculate contrast color for text readability
     * @param {string} color - Color name
     * @returns {string} Black or white for best contrast
     */
    getContrastColor(color) {
        try {
            // Create a temporary element to get the computed color
            const tempDiv = document.createElement('div');
            tempDiv.style.backgroundColor = color;
            tempDiv.style.display = 'none';
            document.body.appendChild(tempDiv);
            const computedColor = getComputedStyle(tempDiv).backgroundColor;
            document.body.removeChild(tempDiv);

            // Parse rgb(r,g,b)
            const rgbMatch = computedColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
            if (rgbMatch) {
                const r = parseInt(rgbMatch[1]);
                const g = parseInt(rgbMatch[2]);
                const b = parseInt(rgbMatch[3]);
                // Calculate luminance
                const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                return luminance > 0.5 ? 'black' : 'white';
            }
        } catch (error) {
            console.warn("Error calculating contrast color:", error);
        }
        return 'black'; // default
    }

    /**
     * Reset input styles
     */
    resetInputStyles() {
        this.colorInput.style.backgroundColor = '';
        this.colorInput.style.color = '';
    }

    /**
     * Handle Enter key press
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyDown(e) {
        if (e.key === 'Enter') {
            this.addColor();
        }
    }

    /**
     * Add a new color to the list
     */
    addColor() {
        const color = this.colorInput.value.trim().toLowerCase();

        if (color === "") {
            this.showFeedback("Por favor, escribe un nombre de color.", "error");
            return;
        }

        if (!this.isValidSpanishColor(color)) {
            this.showFeedback("Por favor, ingresa un nombre de color válido en español.", "error");
            return;
        }

        try {
            const colors = this.getColors();
            if (colors.includes(color)) {
                this.showFeedback("Este color ya está en la lista.", "warning");
                return;
            }

            colors.push(color);
            this.saveColors(colors);
            this.displayColors();
            this.colorInput.value = "";
            this.resetInputStyles();
            this.showFeedback(`Color "${color}" agregado exitosamente.`, "success");
        } catch (error) {
            console.error("Error adding color:", error);
            this.showFeedback("Error al guardar el color.", "error");
        }
    }

    /**
     * Check if color is valid
     * @param {string} color - Color name to validate
     * @returns {boolean} True if valid
     */
    isValidSpanishColor(color) {
        return this.validColors.includes(color);
    }

    /**
     * Remove a color from the list
     * @param {string} color - Color to remove
     */
    removeColor(color) {
        try {
            const colors = this.getColors();
            const filteredColors = colors.filter(c => c !== color);
            this.saveColors(filteredColors);
            this.displayColors();
            this.showFeedback(`Color "${color}" eliminado.`, "success");
        } catch (error) {
            console.error("Error removing color:", error);
            this.showFeedback("Error al eliminar el color.", "error");
        }
    }

    /**
     * Get colors from localStorage
     * @returns {Array} Array of colors
     */
    getColors() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored === null) {
                return [];
            }
            const parsed = JSON.parse(stored);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn("Error parsing stored colors:", error);
            return [];
        }
    }

    /**
     * Save colors to localStorage
     * @param {Array} colors - Array of colors to save
     */
    saveColors(colors) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(colors));
        } catch (error) {
            console.error("Error saving colors:", error);
            this.showFeedback("No se pudieron guardar los colores. Verifica que las cookies estén habilitadas.", "error");
        }
    }

    /**
     * Display colors in the list
     */
    displayColors() {
        this.colorList.innerHTML = "";
        const colors = this.getColors();

        if (colors.length === 0) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "empty-message";
            emptyMessage.textContent = "No hay colores favoritos guardados.";
            this.colorList.appendChild(emptyMessage);
            return;
        }

        colors.forEach(color => {
            const li = document.createElement("li");
            li.className = "color-item";

            const colorDiv = document.createElement("div");
            colorDiv.className = "color-display";
            colorDiv.style.backgroundColor = color;
            colorDiv.setAttribute('aria-label', `Color ${color}`);

            const text = document.createElement("span");
            text.className = "color-name";
            text.textContent = color;

            const removeBtn = document.createElement("button");
            removeBtn.className = "remove-btn";
            removeBtn.textContent = "Eliminar";
            removeBtn.setAttribute('aria-label', `Eliminar color ${color}`);
            removeBtn.addEventListener("click", () => this.removeColor(color));

            li.appendChild(colorDiv);
            li.appendChild(text);
            li.appendChild(removeBtn);
            this.colorList.appendChild(li);
        });
    }

    /**
     * Show feedback message
     * @param {string} message - Message to show
     * @param {string} type - Type of message (success, error, warning)
     */
    showFeedback(message, type = "info") {
        if (this.feedbackElement) {
            this.feedbackElement.textContent = message;
            this.feedbackElement.className = `feedback ${type}`;
        }
    }

    /**
     * Load colors on initialization
     */
    loadColors() {
        this.displayColors();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    window.colorApp = new ColorApp();
});
