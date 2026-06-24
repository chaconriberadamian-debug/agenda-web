const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask() {

    const task = document.getElementById("taskInput").value;
    const date = document.getElementById("dateInput").value;
    const time = document.getElementById("timeInput").value;

    if (task === "") {
        alert("Escribe una tarea");
        return;
    }

    tasks.push({
        task,
        date,
        time
    });

    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((item, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${item.task}<br>
            📅 ${item.date} ⏰ ${item.time}
        `;

        taskList.appendChild(li);
    });

    counter.textContent = tasks.length;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}