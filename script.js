let todos = JSON.parse(localStorage.getItem("todos")) || [];
let done = JSON.parse(localStorage.getItem("done")) || [];
let subTasks = [];

function saveData() {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("done", JSON.stringify(done));
}

function addSubTask() {
    const title = document.getElementById("subTaskInput").value.trim();
    const start = document.getElementById("subStartDate").value;
    const end = document.getElementById("subEndDate").value;

    if (!title || !start || !end) {
        alert("Fill sub task completely!");
        return;
    }

    subTasks.push({ title, startDate: start, endDate: end });

    document.getElementById("subTaskInput").value = "";
    document.getElementById("subStartDate").value = "";
    document.getElementById("subEndDate").value = "";

    displaySubTasks();
}

function displaySubTasks() {
    const list = document.getElementById("subTaskDisplay");
    list.innerHTML = subTasks
        .map(st => `<li>${st.title} (${st.startDate} → ${st.endDate})</li>`)
        .join("");
}

function addTodo() {
    const title = document.getElementById("title").value;
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    if (!title || !start || !end) {
        alert("Fill main task completely!");
        return;
    }

    todos.push({
        id: Date.now(),
        title,
        startDate: start,
        endDate: end,
        subTasks: [...subTasks],
        status: "pending"
    });

    subTasks = [];
    displaySubTasks();
    displayTodos();
    saveData();
}

function markDone(id) {
    const todo = todos.find(t => t.id === id);
    done.push(todo);
    todos = todos.filter(t => t.id !== id);

    displayTodos();
    displayDone();
    saveData();
}

function displayTodos() {
    const list = document.getElementById("todoList");

    list.innerHTML = todos
        .map(todo => `
        <div class="todo-item ${todo.status}">
            <h3>${todo.title}</h3>
            <p>${todo.startDate} → ${todo.endDate}</p>
            <ul>${todo.subTasks.map(st => `<li>${st.title}</li>`).join("")}</ul>
            <button onclick="markDone(${todo.id})">Done</button>
        </div>
        `)
        .join("");
}

function displayDone() {
    const list = document.getElementById("doneList");

    list.innerHTML = done
        .map(t => `<div class="done-item"><h3>${t.title}</h3></div>`)
        .join("");
}

function checkDeadlines() {
    const now = new Date();

    todos.forEach(todo => {
        const end = new Date(todo.endDate);
        const diff = end - now;

        if (diff <= 0 && todo.status !== "expired") {
            todo.status = "expired";
            alert("⛔ Time is up for " + todo.title);
        } else if (diff <= 86400000 && todo.status !== "near") {
            todo.status = "near";
            alert("⚠️ Near deadline: " + todo.title);
        }
    });

    displayTodos();
    saveData();
}

// Restore UI on load
window.onload = () => {
    displayTodos();
    displayDone();
};

setInterval(checkDeadlines, 60000);

