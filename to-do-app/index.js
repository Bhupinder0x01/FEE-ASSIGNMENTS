// Select elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

// load task from local storage 
window.onload = loadTasks;

// sdd task
addBtn.addEventListener("click", addTask);

// search Task
let searchTimer;

searchInput.addEventListener("keyup", function () {

    
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function () {
        searchTask();
    }, 1000);

});


// add task 
function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    createTask(task, false);

    saveTasks();

    taskInput.value = "";
}

// create task 
function createTask(task, completed) {

    const li = document.createElement("li");

// checkbox 
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = completed;

    // text of task 
    const taskText = document.createElement("span");
    taskText.textContent = task;

    if (completed) {
        taskText.style.textDecoration = "line-through";
        taskText.style.color = "gray";
    }

// checkbox function
    checkBox.addEventListener("change", function () {

        if (checkBox.checked) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "gray";
        } else {
            taskText.style.textDecoration = "none";
            taskText.style.color = "black";
        }

        saveTasks();
    });

    // btn container 
    const buttonContainer = document.createElement("div");

//   ? edit btton
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";

    editBtn.addEventListener("click", function () {

        const updatedTask = prompt("Edit Task", taskText.textContent);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            taskText.textContent = updatedTask.trim();
            saveTasks();
        }

    });

    // delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";
    if (checkBox.checked) {
    deleteBtn.style.backgroundColor = "red";
}
    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    // add buttons
    buttonContainer.appendChild(editBtn);
    buttonContainer.appendChild(deleteBtn);

    // add elements
    li.appendChild(checkBox);
    li.appendChild(taskText);
    li.appendChild(buttonContainer);

    taskList.appendChild(li);
}


function saveTasks() {

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (li) {

        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("input").checked
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// load  
function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {
        createTask(task.text, task.completed);
    });

}
// search
function searchTask() {

    const value = searchInput.value.toLowerCase();

    const tasks = taskList.getElementsByTagName("li");

    for (let i = 0; i < tasks.length; i++) {

        const text = tasks[i]
            .querySelector("span")
            .textContent
            .toLowerCase();

        if (text.includes(value)) {
            tasks[i].style.display = "flex";
        } else {
            tasks[i].style.display = "none";
        }
    }
}