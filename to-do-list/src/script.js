const addBtn = document.querySelector('.add-btn');
const taskList = document.querySelector('.task-list');
const addInput = document.querySelector('.add-input');

const tasks = [];

function createTaskElement(task, index) {
    const li = document.createElement('li');
    li.dataset.index = index;
    li.classList.add('task-item');

    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
    <input type="checkbox" class="custom-checkbox" ${task.completed ? 'checked' : ''}>
    <span class="task-text">${task.name}</span>
    <span class="delete-icon">×</span>
    `;

    return li;
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const storedData = localStorage.getItem('tasks');
    
    if (storedData) {
        const loadedTasks = JSON.parse(storedData);
        tasks.length = 0;
        tasks.push(...loadedTasks);
    }
}


function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const taskElement = createTaskElement(task, index);
        taskList.appendChild(taskElement);
    });
}

function addNewTask() {
    const inputText = addInput.value.trim();
    if (inputText === '') return;

    tasks.push ({
        name: inputText,
        completed: false
    });

    saveTasks();
    addInput.value = '';
    addInput.focus();
    renderTasks();
}

addBtn.addEventListener('click', addNewTask);

addInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addNewTask();
    }
})

taskList.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-icon')) {  
        const todoItem = event.target.closest('.task-item');
        const index = parseInt(todoItem.dataset.index);
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        return;
    }

    if (event.target.classList.contains('custom-checkbox')) {
        const todoItem = event.target.closest('.task-item');
        const index = parseInt(todoItem.dataset.index);
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
        return;
    }
});

function newDate() {
    const date = document.querySelector('.date');
    const currentDate = new Date();
    date.innerHTML = new Intl.DateTimeFormat('en-US').format(currentDate);
}

loadTasks();
renderTasks();
newDate();