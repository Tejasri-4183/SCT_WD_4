const taskList = document.getElementById("taskList");

// Load tasks on page load
window.onload = loadTasks;

function addTask() {
    const text = taskInput.value;
    const date = dateInput.value;
    const time = timeInput.value;
    const priority = priorityInput.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        text,
        date,
        time,
        priority,
        completed: false
    };

    saveTask(task);
    displayTask(task);

    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
}

// Display task
function displayTask(task) {
    const li = document.createElement("li");
    li.className = `task ${task.priority.toLowerCase()}`;

    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.innerHTML = `<strong>${task.text}</strong><br>
                      <small>${task.date} ${task.time} | ${task.priority}</small>`;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = () => {
        li.classList.toggle("completed");
        task.completed = !task.completed;
        updateStorage();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.onclick = () => {
        const newText = prompt("Edit task:", task.text);
        if (newText) {
            task.text = newText;
            span.innerHTML = `<strong>${task.text}</strong><br>
                              <small>${task.date} ${task.time} | ${task.priority}</small>`;
            updateStorage();
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.onclick = () => {
        li.remove();
        removeTask(task);
    };

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(span, actions);
    taskList.appendChild(li);
}

// Local Storage Functions
function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = getTasks();
    tasks.forEach(displayTask);
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function updateStorage() {
    const tasks = [];
    document.querySelectorAll(".task").forEach(taskEl => {
        const text = taskEl.querySelector("strong").innerText;
        const info = taskEl.querySelector("small").innerText.split(" | ");
        tasks.push({
            text,
            date: info[0].split(" ")[0],
            time: info[0].split(" ")[1],
            priority: info[1],
            completed: taskEl.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(task) {
    let tasks = getTasks();
    tasks = tasks.filter(t => t.text !== task.text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

