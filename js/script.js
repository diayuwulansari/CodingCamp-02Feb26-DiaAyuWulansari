// Get elements
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const dateInput = document.getElementById('dateInput');
const todoList = document.getElementById('todoList');
const deleteAllBtn = document.getElementById('deleteAll');
const filterBtns = document.querySelectorAll('.filter-btn');
const emptyState = document.getElementById('emptyState');

// Stats elements
const totalTasks = document.getElementById('totalTasks');
const activeTasks = document.getElementById('activeTasks');
const completedTasks = document.getElementById('completedTasks');

// State
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTodos();
    updateStats();
});

// Add todo
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    const date = dateInput.value;
    
    if (text === '') return;
    
    const todo = {
        id: Date.now(),
        text: text,
        date: date,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.unshift(todo);
    saveTodos();
    renderTodos();
    updateStats();
    
    // Reset form
    todoInput.value = '';
    dateInput.value = '';
    todoInput.focus();
    
    // Add animation
    const firstItem = todoList.querySelector('li');
    if (firstItem) {
        firstItem.style.animation = 'none';
        setTimeout(() => {
            firstItem.style.animation = 'slideInRight 0.4s ease';
        }, 10);
    }
});

// Render todos
function renderTodos() {
    todoList.innerHTML = '';
    
    let filteredTodos = todos;
    
    // Apply filter
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    
    // Show empty state
    if (filteredTodos.length === 0) {
        emptyState.classList.add('show');
        todoList.style.display = 'none';
    } else {
        emptyState.classList.remove('show');
        todoList.style.display = 'flex';
    }
    
    // Render each todo
    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        li.style.animationDelay = `${index * 0.05}s`;
        
        li.innerHTML = `
            <div class="todo-checkbox" onclick="toggleTodo(${todo.id})">
                <i class="fas fa-check"></i>
            </div>
            <div class="todo-content">
                <div class="todo-text">${escapeHtml(todo.text)}</div>
                ${todo.date ? `<div class="todo-date"><i class="far fa-calendar"></i> ${formatDate(todo.date)}</div>` : ''}
            </div>
            <div class="todo-actions">
                <button class="todo-btn btn-delete" onclick="deleteTodo(${todo.id})" title="Delete">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        
        todoList.appendChild(li);
    });
}

// Toggle todo completion
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateStats();
    }
}

// Delete todo
function deleteTodo(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
        updateStats();
    }
}

// Delete all todos
deleteAllBtn.addEventListener('click', () => {
    if (todos.length === 0) {
        alert('No tasks to delete!');
        return;
    }
    
    if (confirm('Are you sure you want to delete all tasks? This cannot be undone.')) {
        todos = [];
        saveTodos();
        renderTodos();
        updateStats();
    }
});

// Filter todos
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Set current filter
        currentFilter = btn.dataset.filter;
        
        // Render todos
        renderTodos();
    });
});

// Update statistics
function updateStats() {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;
    
    // Langsung update angka real-time tanpa animasi
    totalTasks.textContent = total;
    activeTasks.textContent = active;
    completedTasks.textContent = completed;
}

// Save to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        todoInput.focus();
    }
});

// Auto-focus input on load
todoInput.focus();