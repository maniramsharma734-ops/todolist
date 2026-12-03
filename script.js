const form = document.querySelector("form");
const taskInput = document.getElementById("task");
const taskList = document.getElementById("task-list");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = taskInput.value.trim();
    if (!task) {
        return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = task;
    taskList.appendChild(listItem);

    taskInput.value = "";
    taskInput.focus();
    
});