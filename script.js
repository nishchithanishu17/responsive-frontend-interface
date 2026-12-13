
const taskList = document.getElementById("taskList");

function updateStats() {
    const tasks = document.querySelectorAll(".task");

    const completed = document.querySelectorAll(
        ".status.completed"
    ).length;

    document.getElementById("total").textContent =
        tasks.length;

    document.getElementById("done").textContent =
        completed;

    document.getElementById("pending").textContent =
        tasks.length - completed;
}

function showForm() {
    const form = document.getElementById("addForm");

    form.style.display =
        form.style.display === "flex" ? "none" : "flex";

    if (form.style.display === "flex") {
        document.getElementById("taskInput").focus();
    }
}

function addTask() {
    const input = document.getElementById("taskInput");
    const value = input.value.trim();

    if (value === "") {
        alert("Please enter a task!");
        return;
    }

    const task = document.createElement("div");
    task.className = "task";

    const info = document.createElement("div");
    info.className = "task-info";

    const heading = document.createElement("h3");
    heading.textContent = value;

    const date = document.createElement("p");
    date.textContent = "Due: No date set";

    info.append(heading, date);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = "Pending";

    const done = document.createElement("button");
    done.textContent = "Done";
    done.onclick = function() {
        completeTask(done);
    };

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.textContent = "Delete";
    remove.onclick = function() {
        deleteTask(remove);
    };

    actions.append(status, done, remove);
    task.append(info, actions);

    taskList.appendChild(task);

    input.value = "";

    updateStats();
}

function completeTask(button) {
    const task = button.closest(".task");
    const status = task.querySelector(".status");

    status.textContent = "Completed";
    status.classList.add("completed");

    button.remove();

    updateStats();
}

function deleteTask(button) {
    button.closest(".task").remove();

    updateStats();
}

updateStats();
