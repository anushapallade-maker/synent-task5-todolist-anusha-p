const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function addTask() {

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text:text
    });

    renderTasks();

    taskInput.value = "";
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.textContent = task.text;

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", addTask);
function toggleTask(index){
    tasks[index].completed =
    !tasks[index].completed;

    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}