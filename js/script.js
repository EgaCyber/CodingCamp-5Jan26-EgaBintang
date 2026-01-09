// Temporary Storage For To Do Items
let todos = [];

// Function Add Todo Items
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
        return;
    }

    const newTodo = {
        task: todoInput.value,
        date: todoDate.value
    };

    todos.push(newTodo);

    renderTodos();

    todoInput.value = '';
    todoDate.value = '';
}

// RENDER TODOS (DEFAULT = semua todos)
function renderTodos(data = todos) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    if (data.length === 0) {
        todoList.innerHTML = '<li>No todos available</li>';
        return;
    }

    data.forEach(todo => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">
                ${todo.task}
                <span class="text-sm text-gray-500">(${todo.date})</span>
            </p>
            <hr />
        </li>`;
    });
}

// Remove All Todos
function removeAllTodo() {
    todos = [];
    renderTodos();
}

// Filter Todo by Date
function filterTodo() {
    const filterDate = document.getElementById('filter-date').value;

    if (filterDate === '') {
        alert('Please select a date to filter.');
        return;
    }

    const filteredTodos = todos.filter(todo => todo.date === filterDate);
    renderTodos(filteredTodos);
}
