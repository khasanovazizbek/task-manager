
export function addTask(tasks, task) {
    if (!task.trim()) {
        return tasks;
    }

    return [...tasks, task];
}

// Browser code
if (typeof document !== "undefined") {

    let tasks = [];

    const input = document.getElementById("taskInput");
    const button = document.getElementById("addButton");
    const taskList = document.getElementById("taskList");
    const count = document.getElementById("count");

    button.addEventListener("click", () => {

        tasks = addTask(tasks, input.value);

        taskList.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");
            li.textContent = task;
            taskList.appendChild(li);
        });

        count.textContent = tasks.length;

        input.value = "";
    });
}
