const taskInput = document.getElementById("taskInput");
const taskDescription = document.getElementById("taskDescription");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");

const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let selectedColor = "gray";

const colorBoxes = document.querySelectorAll(".color-box");

colorBoxes.forEach(box => {
    box.addEventListener("click", function () {
        selectedColor = this.dataset.color;
    });
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "") {

    taskList.innerHTML = "";

    tasks
        .filter(task =>
            task.text.toLowerCase().includes(filter.toLowerCase())
        )

        .forEach((task, index) => {

            const li = document.createElement("li");

            if (task.done) {
                li.classList.add("done");
            }

            li.innerHTML = `
            <span style="border-left:5px solid ${task.color}; padding-left:8px; display:block;">

                <b>${task.text}</b><br>

                Description: ${task.description}<br>

                Category: ${task.category}<br>

                Priority: ${task.priority}<br>

                Due Date: ${task.date}<br>

                Time: ${task.time}

            </span>

            <button class="done-btn">Done</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
            `;

            li.querySelector(".done-btn").addEventListener("click", function () {

                task.done = !task.done;

                saveTasks();

                renderTasks(searchInput.value);

                if (task.done) {
                    alert("🎉 Congratulations! You completed your task.");
                }

            });

 li.querySelector(".edit-btn").addEventListener("click", function () {

  const newTitle = prompt("Task Title:", task.text);

 if (newTitle !== null) {

     task.text = newTitle;

     task.description = prompt("Description:", task.description);

     task.category = prompt("Category:", task.category);

     task.priority = prompt("Priority:", task.priority);

     task.date = prompt("Due Date:", task.date);

     task.time = prompt("Time:", task.time);

     saveTasks();

      renderTasks(searchInput.value);

                }

            });

     li.querySelector(".delete-btn").addEventListener("click", function () {

      tasks.splice(index, 1);

      saveTasks();

     renderTasks(searchInput.value);

            });

            taskList.appendChild(li);

        });

}

addBtn.addEventListener("click", function () {

    if (taskInput.value === "") return;

    tasks.push({

        text: taskInput.value,
        description: taskDescription.value,
        category: taskCategory.value,
        priority: taskPriority.value,
        date: taskDate.value,
        time: taskTime.value,
        color: selectedColor,
        done: false

    });

    saveTasks();

    renderTasks(searchInput.value);

    taskInput.value = "";
    taskDescription.value = "";
    taskCategory.value = "";
    taskPriority.value = "";
    taskDate.value = "";
    taskTime.value = "";

});

searchInput.addEventListener("input", function () {

    renderTasks(this.value);

});

renderTasks();