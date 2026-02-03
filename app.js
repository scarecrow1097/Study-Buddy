loadState();

let editingTaskId = null;
let currentFilter = "all";

function handleNavClick(e) {
    e.preventDefault();

    let targetId = this.getAttribute("data-target");

    appState.currentPage = targetId;
    saveState();

    showPage(targetId);
    setActiveLink(targetId);
}


function setupNavigation() {
    let links = document.querySelectorAll(".nav-link");

    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener("click", handleNavClick);
    }
}

function showError(id, message) {
    let el = document.getElementById(id);
    el.textContent = message;
    el.style.display = "block";
}

function hideError(id) {
    let el = document.getElementById(id);
    el.textContent = "";
    el.style.display = "none";
}

function clearTaskForm() {
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskDueDate").value = "";
    document.getElementById("taskPriority").value = "Medium";
    document.getElementById("taskCategory").value = "";
}

function handleTaskSubmit(e) {
    e.preventDefault();
    hideError("titleError");
    hideError("dateError")

    let title = document.getElementById("taskTitle").value.trim();
    let desc = document.getElementById("taskDesc").value.trim();
    let dueDate = document.getElementById("taskDueDate").value;
    let priority = document.getElementById("taskPriority").value;
    let category = document.getElementById("taskCategory").value.trim();

    let valid = true;

    if (title === "") {
        showError("titleError", "Title is required");
        valid = false;
    }

    if (dueDate === "") {
        showError("dateError", "Due date is required");
        valid = false;
    }

    if (valid === false) {
        return;
    }

    if (editingTaskId === null) {
        let newTask = {
            id: Date.now(),
            title: title,
            description: desc,
            dueDate: dueDate,
            priority: priority,
            category: category,
            completed: false
        };

        appState.tasks.push(newTask);
    } else {
        for (let i = 0; i < appState.tasks.length; i++) {
            if (appState.tasks[i].id === editingTaskId) {
                appState.tasks[i].title = title;
                appState.tasks[i].description = desc;
                appState.tasks[i].dueDate = dueDate;
                appState.tasks[i].priority = priority;
                appState.tasks[i].category = category;
                break;
            }
        }

        editingTaskId = null;
        document.getElementById("taskSubmitBtn").textContent = "Add Task";
    }

    saveState();
    renderTasks();
    updateDashboard();
    clearTaskForm();
}

function setupTasks() {
    let form = document.getElementById("taskForm");
    form.addEventListener("submit", handleTaskSubmit);

    let list = document.getElementById("tasksList");
    list.addEventListener("click", handleTaskListClick);

    let filters = document.getElementById("taskFilters");
    filters.addEventListener("click", handleFilterClick);

    renderTasks();
    updateDashboard();
}

function handleTaskListClick(e) {
    let clicked = e.target;

    if (clicked.tagName !== "BUTTON") {
        return;
    }

    let card = clicked.closest(".task-card");
    let taskId = Number(card.getAttribute("data-id"));

    if (clicked.classList.contains("delete-btn")) {
        deleteTask(taskId);
    } else if (clicked.classList.contains("complete-btn")) {
        toggleComplete(taskId);
    } else if (clicked.classList.contains("edit-btn")) {
        startEditTask(taskId);
    }
}

function deleteTask(taskId) {
    let ok = confirm("Delete this task?")

    if (ok == false) {
        return;
    }

    let newTasks = [];

    for (let i = 0; i < appState.tasks.length; i++) {
        if (appState.tasks[i].id !== taskId) {
            newTasks.push(appState.tasks[i]);
        }
    }

    appState.tasks = newTasks;
    saveState();
    renderTasks();
    updateDashboard();
}

function toggleComplete(taskId) {
    for (let i = 0; i < appState.tasks.length; i++) {
        if (appState.tasks[i].id === taskId) {
            appState.tasks[i].completed = !appState.tasks[i].completed;
            break;
        }
    }
    saveState();
    renderTasks();
    updateDashboard();
}


function startEditTask(taskId) {
    editingTaskId = taskId;

    let t = null;

    for (let i = 0; i < appState.tasks.length; i++) {
        if (appState.tasks[i].id === taskId) {
            t = appState.tasks[i];
            break;
        }
    }

    if (t == null) {
        return;
    }

    document.getElementById("taskTitle").value = t.title;
    document.getElementById("taskDesc").value = t.description;
    document.getElementById("taskDueDate").value = t.dueDate;
    document.getElementById("taskPriority").value = t.priority;
    document.getElementById("taskCategory").value = t.category;

    document.getElementById("taskSubmitBtn").textContent = "Save Task";
}

function handleFilterClick(e) {
    let clicked = e.target;

    if (clicked.tagName !== "BUTTON") {
        return;
    }

    currentFilter = clicked.getAttribute("data-filter");
    renderTasks();
    updateDashboard();
}

function clearHabitForm() {
    document.getElementById("habitName").value = "";
    document.getElementById("habitGoal").value = "";

}

function handleHabitSubmit(e) {
    e.preventDefault();

    hideError("habitNameError");
    hideError("habitGoalError");

    let name = document.getElementById("habitName").value.trim();
    let goalValue = document.getElementById("habitGoal").value;

    let valid = true;

    if (name === "") {
        showError("habitNameError", "Habit name is required.")
        valid = false;
    }

    if (goalValue === "" || Number(goalValue) <= 0) {
        showError("habitGoalError", "Weekly goal should be 1 or more.")
        valid = false;
    }

    if (valid === false) {
        return;
    }

    let newHabit = {
        id: Date.now(),
        name: name,
        goal: Number(goalValue),
        count: 0
    };

    appState.habits.push(newHabit);
    saveState();

    renderHabits();
    clearHabitForm();
}

function setupHabits() {
    let form = document.getElementById("habitForm");
    form.addEventListener("submit", handleHabitSubmit);

    let list = document.getElementById("habitsList");
    list.addEventListener("click", handleHabitsListClick);


    renderHabits();
}

function handleHabitsListClick(e) {
    let clicked = e.target;

    let card = clicked.closest(".habit-card");
    if (card === null) {
        return;
    }
    if (clicked.tagName !== "BUTTON") {
        return;
    }

    let habitId = Number(card.getAttribute("data-id"));

    if (clicked.classList.contains("habit-plus-btn")) {
        incrementHabit(habitId);
    } else if (clicked.classList.contains("habit-reset-btn")) {
        resetHabit(habitId);
    }

}

function incrementHabit(habitId) {
    for (let i = 0; i < appState.habits.length; i++) {
        if (appState.habits[i].id === habitId) {
            appState.habits[i].count = appState.habits[i].count + 1;
            break;
        }
    }
    saveState();
    renderHabits();
}

function resetHabit(habitId) {
    let ok = confirm("Reset this habit's progress?")
    if (ok === false) {
        return;
    }

    for (let i = 0; i < appState.habits.length; i++) {
        if (appState.habits[i].id === habitId) {
            appState.habits[i].count = 0;
            break;
        }
    }

    saveState();
    renderHabits();
}

function toggleFavorite(resourceId) {
    let idx = appState.favorites.indexOf(resourceId);

    if (idx === -1) {
        appState.favorites.push(resourceId);
    } else {
        appState.favorites.splice(idx, 1);
    }

    saveState();
    renderResources();
}

function handleResourcesClick(e) {
    let clicked = e.target;

    if (clicked.tagName !== "BUTTON") {
        return;
    }

    if (clicked.classList.contains("fav-btn")) {
        let card = clicked.closest(".resource-card");

        if (card === null) {
            return;
        }

        let id = Number(card.getAttribute("data-id"));
        toggleFavorite(id);
    }
}

function setupResources(){
    let search = document.getElementById("resourceSearch");
    search.addEventListener("input", renderResources);

    let list = document.getElementById("resourcesList");
    list.addEventListener("click", handleResourcesClick);

    let favOnly = document.getElementById("favOnly");
    favOnly.addEventListener("change",renderResources);
    renderResources();
}

function handleThemeToggle(e){
    if(e.target.checked){
        appState.settings.theme="dark";
    } else {
        appState.settings.theme="light";
    }

    saveState();
    applyTheme();
}

function resetAllData(){
    let ok = confirm("This will delete all tasks, habits, and favorites. Continue?");
    if(ok === false){
        return;
    }

    localStorage.removeItem(STORAGE_KEY);

    location.reload();
}

function setupSettings(){
    let toggle= document.getElementById("themeToggle");
    toggle.checked= (appState.settings.theme === "dark");
    toggle.addEventListener("change", handleThemeToggle);

    let resetBtn= document.getElementById("reset-btn");
    resetBtn.addEventListener("click",resetAllData);
}

loadState();

setupNavigation();
setupTasks();
setupHabits();
setupResources();
setupSettings();

applyTheme();
updateDashboard();

showPage(appState.currentPage);
setActiveLink(appState.currentPage);
