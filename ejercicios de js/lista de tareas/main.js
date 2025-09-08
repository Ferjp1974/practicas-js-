/**
 * Aplicación de Lista de Tareas
 * Gestiona tareas con persistencia en localStorage
 */
class TaskApp {
    constructor() {
        this.storageKey = "tareas";
        this.taskInput = document.getElementById("taskInput");
        this.addTaskBtn = document.getElementById("addTaskBtn");
        this.taskList = document.getElementById("taskList");
        this.feedbackElement = document.getElementById("task-feedback");

        this.init();
    }

    /**
     * Inicializar la aplicación
     */
    init() {
        try {
            this.addTaskBtn.addEventListener("click", () => this.addTask());
            this.taskInput.addEventListener("keydown", (e) => this.handleKeyDown(e));
            this.loadTasks();
        } catch (error) {
            console.error("Error initializing TaskApp:", error);
            this.showFeedback("Error al inicializar la aplicación", "error");
        }
    }

    /**
     * Manejar la pulsación de la tecla Enter
     * @param {KeyboardEvent} e - Evento del teclado
     */
    handleKeyDown(e) {
        if (e.key === 'Enter') {
            this.addTask();
        }
    }

    /**
     * Agregar una nueva tarea a la lista
     */
    addTask() {
        const taskText = this.taskInput.value.trim();

        if (taskText === "") {
            this.showFeedback("Por favor, escribe una tarea.", "error");
            return;
        }

        try {
            const tasks = this.getTasks();
            const newTask = {
                id: Date.now(),
                text: taskText,
                completed: false,
                createdAt: new Date().toISOString()
            };

            tasks.push(newTask);
            this.saveTasks(tasks);
            this.displayTasks();
            this.taskInput.value = "";
            this.showFeedback(`Tarea "${taskText}" agregada exitosamente.`, "success");
        } catch (error) {
            console.error("Error adding task:", error);
            this.showFeedback("Error al guardar la tarea.", "error");
        }
    }

    /**
     * Eliminar una tarea de la lista
     * @param {number} taskId - ID de la tarea a eliminar
     */
    removeTask(taskId) {
        try {
            const tasks = this.getTasks();
            const filteredTasks = tasks.filter(task => task.id !== taskId);
            this.saveTasks(filteredTasks);
            this.displayTasks();
            this.showFeedback("Tarea eliminada.", "success");
        } catch (error) {
            console.error("Error removing task:", error);
            this.showFeedback("Error al eliminar la tarea.", "error");
        }
    }

    /**
     * Alternar el estado de completitud de la tarea
     * @param {number} taskId - ID de la tarea a alternar
     */
    toggleTask(taskId) {
        try {
            const tasks = this.getTasks();
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                this.saveTasks(tasks);
                this.displayTasks();
            }
        } catch (error) {
            console.error("Error toggling task:", error);
            this.showFeedback("Error al actualizar la tarea.", "error");
        }
    }

    /**
     * Obtener tareas desde localStorage
     * @returns {Array} Arreglo de tareas
     */
    getTasks() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored === null) {
                return [];
            }
            const parsed = JSON.parse(stored);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn("Error parsing stored tasks:", error);
            return [];
        }
    }

    /**
     * Guardar tareas en localStorage
     * @param {Array} tasks - Arreglo de tareas a guardar
     */
    saveTasks(tasks) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(tasks));
        } catch (error) {
            console.error("Error saving tasks:", error);
            this.showFeedback("No se pudieron guardar las tareas. Verifica que las cookies estén habilitadas.", "error");
        }
    }

    /**
     * Mostrar tareas en la lista
     */
    displayTasks() {
        this.taskList.innerHTML = "";
        const tasks = this.getTasks();

        if (tasks.length === 0) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "empty-message";
            emptyMessage.textContent = "No hay tareas pendientes. ¡Agrega una nueva tarea!";
            this.taskList.appendChild(emptyMessage);
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement("li");
            li.className = "task-item";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute('aria-label', `Marcar tarea "${task.text}" como completada`);
            checkbox.addEventListener("change", () => this.toggleTask(task.id));

            const text = document.createElement("span");
            text.className = `task-text ${task.completed ? 'completed' : ''}`;
            text.textContent = task.text;
            text.setAttribute('aria-label', `Tarea: ${task.text}`);

            const removeBtn = document.createElement("button");
            removeBtn.className = "remove-btn";
            removeBtn.textContent = "Eliminar";
            removeBtn.setAttribute('aria-label', `Eliminar tarea "${task.text}"`);
            removeBtn.addEventListener("click", () => this.removeTask(task.id));

            li.appendChild(checkbox);
            li.appendChild(text);
            li.appendChild(removeBtn);
            this.taskList.appendChild(li);
        });
    }

    /**
     * Mostrar mensaje de retroalimentación
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de mensaje (éxito, error, advertencia)
     */
    showFeedback(message, type = "info") {
        if (this.feedbackElement) {
            this.feedbackElement.textContent = message;
            this.feedbackElement.className = `feedback ${type}`;
            // Clear feedback after 3 seconds
            setTimeout(() => {
                this.feedbackElement.textContent = "";
                this.feedbackElement.className = "feedback";
            }, 3000);
        }
    }

    /**
     * Cargar tareas al inicializar
     */
    loadTasks() {
        this.displayTasks();
    }
}

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
    window.taskApp = new TaskApp();
});
