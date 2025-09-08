/**
 * Visit Counter Application
 * Manages visit counting with localStorage persistence
 */
class VisitCounter {
    constructor() {
        this.storageKey = "contadorVisitas";
        this.counterElement = document.getElementById("contador");
        this.currentVisitElement = document.getElementById("current-visit");
        this.counterValueElement = document.querySelector(".counter-value");

        this.init();
    }

    /**
     * Initialize the counter
     */
    init() {
        try {
            this.loadAndUpdateCounter();
        } catch (error) {
            console.error("Error initializing visit counter:", error);
            this.handleError();
        }
    }

    /**
     * Load counter from localStorage and update display
     */
    loadAndUpdateCounter() {
        let visitCount = this.getStoredVisitCount();

        // Increment for current visit
        visitCount++;

        // Store updated count
        this.setStoredVisitCount(visitCount);

        // Update display
        this.updateDisplay(visitCount);
    }

    /**
     * Get visit count from localStorage
     * @returns {number} The stored visit count or 0 if not found
     */
    getStoredVisitCount() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored === null) {
                return 0;
            }
            const parsed = JSON.parse(stored);
            return typeof parsed === 'number' && parsed >= 0 ? parsed : 0;
        } catch (error) {
            console.warn("Error parsing stored visit count:", error);
            return 0;
        }
    }

    /**
     * Store visit count in localStorage
     * @param {number} count - The visit count to store
     */
    setStoredVisitCount(count) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(count));
        } catch (error) {
            console.error("Error storing visit count:", error);
            // localStorage might be full or disabled
            alert("No se pudo guardar el contador de visitas. Verifica que las cookies estén habilitadas.");
        }
    }

    /**
     * Update the display elements
     * @param {number} count - The current visit count
     */
    updateDisplay(count) {
        if (this.counterValueElement) {
            this.counterValueElement.textContent = count;
        }

        if (this.currentVisitElement) {
            this.currentVisitElement.textContent = count;
        }

        // Update aria-label for accessibility
        if (this.counterElement) {
            this.counterElement.setAttribute('aria-label', `Número de visitas: ${count}`);
        }
    }

    /**
     * Handle initialization errors
     */
    handleError() {
        const errorMessage = "Error al cargar el contador de visitas.";
        if (this.counterValueElement) {
            this.counterValueElement.textContent = "Error";
        }
        console.error(errorMessage);
    }

    /**
     * Reset the counter (for testing purposes)
     */
    reset() {
        this.setStoredVisitCount(0);
        this.updateDisplay(0);
    }
}

// Initialize the counter when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.visitCounter = new VisitCounter();
});
