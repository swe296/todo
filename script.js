// =========================
// Full Featured To-Do List
// =========================

// Select elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const filterSelect = document.getElementById("filter");
const themeToggle = document.getElementById("themeToggle");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Event listeners
addBtn.addEventListener("click", addTask);
filterSelect.addEventListener("change", filterTasks);
themeToggle.addEventListener("click", toggleTheme);

// ------------------
// Functions
// ------------------

// Add new task
function addTask() {
  if (taskInput.value.trim() === "") return;

  const task = {
    text: taskInput.value.trim(),
    completed: false
  };

  createTaskElement(task);
  saveTask(task);

  taskInput.value = "";
}

// Create task element in DOM
function createTaskElement(task) {
  const li = document.createElement("li");
  li.textContent = task.text;

  // Apply completed style
  if (task.completed) {
    li.classList.add("completed");
  }

  // Toggle completed on click
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    toggleComplete(task.text);
  });

  // Delete button ❌
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.style.marginLeft = "10px";
  delBtn.onclick = (e) => {
    e.stopPropagation(); // prevent triggering toggle
    li.remove();
    deleteTask(task.text);
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(createTaskElement);

  // Load theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
}

// Delete task
function deleteTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Toggle task complete
function toggleComplete(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(t =>
    t.text === taskText ? { ...t, completed: !t.completed } : t
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Filter tasks
function filterTasks() {
  const filter = filterSelect.value;
  const tasks = taskList.querySelectorAll("li");

  tasks.forEach(li => {
    if (filter === "all") {
      li.style.display = "flex";
    } else if (filter === "completed") {
      li.style.display = li.classList.contains("completed") ? "flex" : "none";
    } else if (filter === "pending") {
      li.style.display = !li.classList.contains("completed") ? "flex" : "none";
    }
  });
}

// Toggle dark/light theme
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}
