const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    taskCount.textContent = `${tasks.length} Task${tasks.length !== 1 ? "s" : ""}`;
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "task";

        li.innerHTML = `
            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="edit-btn">
                    <i class="fas fa-pen"></i>
                </button>

                <button class="delete-btn">
                    <i class="fas fa-trash"></i>
                </button>

            </div>
        `;

        const taskText = li.querySelector(".task-text");

        taskText.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        li.querySelector(".edit-btn")
            .addEventListener("click", () => {

                const updatedText = prompt(
                    "Edit Task",
                    task.text
                );

                if (
                    updatedText &&
                    updatedText.trim() !== ""
                ) {
                    tasks[index].text = updatedText;
                    saveTasks();
                    renderTasks();
                }
            });

        li.querySelector(".delete-btn")
            .addEventListener("click", () => {

                li.classList.add("removing");

                setTimeout(() => {

                    tasks.splice(index, 1);

                    saveTasks();
                    renderTasks();

                }, 350);
            });

        taskList.appendChild(li);
    });

    updateCounter();
}

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {
        addTask();
    }

});

renderTasks();