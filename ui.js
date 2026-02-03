function showPage(pageID) {
    let pages = document.querySelectorAll(".page");
    let i;

    for (i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    document.getElementById(pageID).style.display = "block";

}

function setActiveLink(pageID) {
    let links = document.querySelectorAll(".nav-link");

    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
        if (links[i].getAttribute("data-target") === pageID) {
            links[i].classList.add("active");
        }
    }
}

function renderTasks() {
    let listDiv = document.getElementById("tasksList");
    let html = "";

    if (appState.tasks.length === 0) {
        listDiv.innerHTML = "<p>No tasks yet</p>";
        return;
    }

    for (let i = 0; i < appState.tasks.length; i++) {
        let t = appState.tasks[i];

        if (currentFilter === "active" && t.completed === true) {
            continue;
        }

        if (currentFilter === "completed" && t.completed === false) {
            continue;
        }

        html += `
    <div class="task-card" data-id="${t.id}">
      <h3>${t.title}</h3>
      <p><strong>Due:</strong> ${t.dueDate}</p>
      <p><strong>Priority:</strong> ${t.priority}</p>
      <p><strong>Category:</strong> ${t.category}</p>
      <p>${t.description}</p>

      <button class="complete-btn">${t.completed ? "Uncomplete" : "Complete"}</button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    </div>
  `;
    }

    listDiv.innerHTML = html;
}

function updateDashboard() {
    let total = appState.tasks.length;
    let completed = 0;

    for (let i = 0; i < appState.tasks.length; i++) {
        if (appState.tasks[i].completed === true) {
            completed++;
        }
    }

    let active = total - completed;
    let percent = 0;

    if (total > 0) {
        percent = Math.round((completed / total) * 100);
    }

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("activeTasks").textContent = active;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("progressPercent").textContent = percent + "%";

}

function renderHabits() {
    let listDiv = document.getElementById("habitsList");
    let html = "";

    if (appState.habits.length === 0) {
        listDiv.innerHTML = "<p>No habits yet.</p>";
        return;
    }

    for (let i = 0; i < appState.habits.length; i++) {
        let h = appState.habits[i];

        html += `
      <div class="habit-card" data-id="${h.id}">
        <h3>${h.name}</h3>
        <p><strong>Goal:</strong> ${h.goal} per week</p>
        <p><strong>Progress:</strong> ${h.count} / ${h.goal}</p>

        <button class="habit-plus-btn">+1</button>
        <button class="habit-reset-btn">Reset</button>
      </div>
    `;
    }

    listDiv.innerHTML = html;
}

function renderResources() {
    let favOnly = document.getElementById("favOnly").checked;
    let listDiv = document.getElementById("resourcesList");
    let search = document.getElementById("resourceSearch").value.trim().toLowerCase();

    let html = "";
    let shown = 0;

    for (let i = 0; i < resourcesData.length; i++) {
        let r = resourcesData[i];

        let text = (r.title + " " + r.category).toLowerCase();
        if (search !== "" && text.indexOf(search) === -1) {
            continue;
        }

        let isFav = appState.favorites.indexOf(r.id) !== -1;

        if (favOnly === true && isFav === false) {
            continue;
        }

        html += `
      <div class="resource-card ${isFav ? "fav" : ""}" data-id="${r.id}">
        <h3>${r.title}</h3>
        <p><strong>Category:</strong> ${r.category}</p>
        <a href="${r.url}" target="_blank">Open</a>
        <button class="fav-btn">${isFav ? "★ Favorited" : "☆ Favorite"}</button>
      </div>
    `;
        shown++;
    }

    if (shown === 0) {
        html = "<p>No matching resources.</p>";
    }

    listDiv.innerHTML = html;
}

function applyTheme(){
    document.body.className= "theme-" + appState.settings.theme;
}
