//Temporary Storage For To Do Items 
let todos = [];

//Function Add Todo Items
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if(todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
    } else {
        const newTodo = {
            task: todoInput.value,
            date: todoDate.value
        };

        // Add the new todo at todos array
        todos.push(newTodo);

        renderTodos();

        //Clear Input Value
        todoInput.value = '';
        todoDate.value = '';
    }
    console.log(todoInput.value);
    console.log(todoDate.value);
}

function renderTodos(){
    const todoList = document.getElementById('todo-list');

    //clear existing list
    todoList.innerHTML = '';

    //render each todo item
    todos.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl"> ${todo.task}<span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}
//Function Remove All Todo Items
function removeAllTodo() {
    todos = [];

    //Rerender Todo
    renderTodos();
}
//Function Filter Todo
function filterTodo() {}