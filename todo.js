let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

let currentFilter = 'all';

function setFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const desc = document.getElementById('task').value.trim();
    const urgency = parseInt(document.getElementById('urgency').value);
    const importance = parseInt(document.getElementById('importance').value);

    if (!desc) return alert("Please enter a task!");

    const priorityScore = urgency + importance;

    tasks.push({ desc, urgency, importance, priorityScore, completed: false });
    saveTasks();
    sortTasks();
    renderTasks();
    document.getElementById('task').value = '';
}

function sortTasks() {
    tasks.sort((a, b) => b.priorityScore - a.priorityScore);
}

function renderTasks() {
    const list = document.getElementById('task_list');
    list.innerHTML = '';
    tasks.forEach((task, index) => {
        if (currentFilter === 'active' && task.completed) return;
        if (currentFilter === 'completed' && !task.completed) return;

        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;

        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
            li.classList.toggle('completed', task.completed);
    });

    const label = document.createElement('span');
    label.textContent = `${task.desc} (Urgency: ${task.urgency}, Importance: ${task.importance})`;

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.textContent = 'Edit';

    editButton.addEventListener('click', () => {
        const newDesc = prompt('Edit this task:', task.desc);

        if (newDesc === null || newDesc.trim() === '') {
            return; // User cancelled or entered an empty string
        }

        task.desc = newDesc.trim();
        saveTasks();
        renderTasks();
    })

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';

    deleteButton.addEventListener('click', () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    })

    const priorityClass = task.priorityScore >= 5 ? 'high' : task.priorityScore >= 3 ? 'medium' : 'low';

    li.className = priorityClass;
    li.classList.toggle('completed', task.completed);
    li.append(checkbox, label, editButton, deleteButton);
    list.appendChild(li);
});
}

renderTasks();