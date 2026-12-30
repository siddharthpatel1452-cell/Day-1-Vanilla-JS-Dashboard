
let tasks = [
    { id: 1, title: "Build Portfolio Website", status: "Completed" },
    { id: 2, title: "Learn JavaScript DOM", status: "In Progress" },
    { id: 3, title: "Create React Project", status: "Pending" },
    { id: 4, title: "Practice CSS Grid", status: "Completed" },
    { id: 5, title: "Learn Node.js", status: "Pending" }
];

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const progressTasks = document.getElementById("progressTasks");
const pendingTasks = document.getElementById("pendingTasks");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

const addTaskBtn = document.getElementById("addTaskBtn");
const addTaskSection = document.getElementById("addTaskSection");
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskStatus = document.getElementById("taskStatus");
const cancelBtn = document.getElementById("cancelBtn");

// Update dashboard statistics
function updateStats() {
    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.status === "Completed").length;

    progressTasks.textContent =
        tasks.filter(task => task.status === "In Progress").length;

    pendingTasks.textContent =
        tasks.filter(task => task.status === "Pending").length;
}

// Display tasks on dashboard
function displayTasks() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" || task.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    taskList.innerHTML = "";

    filteredTasks.forEach(task => {
        const card = document.createElement("article");
        card.className = "task-card";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const idText = document.createElement("p");
        idText.textContent = `Task ID: ${task.id}`;

        details.append(heading, idText);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const status = document.createElement("span");
        status.className = `status ${task.status.replace(" ", "-")}`;
        status.textContent = task.status;

        const select = document.createElement("select");
        select.className = "status-select";
        select.setAttribute("aria-label", `Change status of ${task.title}`);

        ["Pending", "In Progress", "Completed"].forEach(optionText => {
            const option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            option.selected = task.status === optionText;
            select.appendChild(option);
        });

        select.addEventListener("change", () => {
            task.status = select.value;
            updateStats();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            updateStats();
            displayTasks();
        });

        actions.append(status, select, deleteButton);
        card.append(details, actions);
        taskList.appendChild(card);
    });

    taskCount.textContent =
        `${filteredTasks.length} of ${tasks.length} tasks`;

    emptyMessage.hidden = filteredTasks.length !== 0;
}

// Real-time search
searchInput.addEventListener("input", displayTasks);

// Filter by status
statusFilter.addEventListener("change", displayTasks);

// Show add task form
addTaskBtn.addEventListener("click", () => {
    addTaskSection.hidden = false;
    taskTitle.focus();
});

// Hide add task form
cancelBtn.addEventListener("click", () => {
    addTaskSection.hidden = true;
    taskForm.reset();
});

// Add new task
taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = taskTitle.value.trim();

    if (!title) return;

    const newTask = {
        id: Date.now(),
        title: title,
        status: taskStatus.value
    };

    tasks.push(newTask);

    taskForm.reset();
    addTaskSection.hidden = true;

    searchInput.value = "";
    statusFilter.value = "All";

    updateStats();
    displayTasks();
});

// Initial dashboard rendering
updateStats();
displayTasks();
