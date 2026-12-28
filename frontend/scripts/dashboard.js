
/* =========================================
   TECHBRIDGE INTERN DASHBOARD
   TASK 6
========================================= */



/* =========================================
   STEP 1: API CONFIGURATION AND TASK STATE
========================================= */

const API_BASE_URL = "https://techbridge-task-api-sdut.onrender.com/api";

let internshipTasks = [];




// Previous statuses are maintained to support Undo Completion.
function getPreviousStatus(task) {

    if (task.previousStatus) {
        return task.previousStatus;
    }

    return task.id === 6 ? "in-progress" : "not-started";

}




/* =========================================
   STEP 2: SELECT DASHBOARD ELEMENTS
========================================= */

const taskGrid = document.getElementById("dashboard-task-grid");
const emptyState = document.getElementById("task-empty-state");

const totalTasksElement = document.getElementById("total-tasks");
const completedTasksElement = document.getElementById("completed-tasks");
const remainingTasksElement = document.getElementById("remaining-tasks");
const progressPercentageElement = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");

const taskFilterButtons = document.querySelectorAll(".task-filter");
const taskSearchInput = document.getElementById("task-search");

// API connection and loading elements
const apiStatusIndicator = document.getElementById("api-status-indicator");
const apiStatusText = document.getElementById("api-status-text");

const taskLoadingState = document.getElementById("task-loading-state");
const taskErrorState = document.getElementById("task-error-state");
const taskErrorMessage = document.getElementById("task-error-message");
const retryTasksButton = document.getElementById("retry-tasks-btn");


let activeTaskFilter = "all";


/* =========================================
   STEP 3: FORMAT TASK STATUS
========================================= */

function getStatusLabel(status) {

    const labels = {
        "completed": "Completed",
        "in-progress": "In Progress",
        "not-started": "Not Started"
    };

    return labels[status] || "Unknown";

}


/* =========================================
   STEP 4: FETCH TASKS FROM BACKEND API
========================================= */

function setBackendStatus(connected) {

    apiStatusIndicator.classList.toggle("connected", connected);
    apiStatusIndicator.classList.toggle("offline", !connected);

    apiStatusText.textContent = connected
        ? "Connected"
        : "Offline";

}


async function fetchTasks() {

    taskLoadingState.hidden = false;
    taskErrorState.hidden = true;
    taskGrid.innerHTML = "";
    emptyState.hidden = true;

    try {

        const response = await fetch(`${API_BASE_URL}/tasks`);

        if (!response.ok) {
            throw new Error("Unable to retrieve tasks from the server.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid task data received from the server.");
        }

        internshipTasks = result.data.map(task => ({
            ...task,
            previousStatus: getPreviousStatus(task)
        }));

        setBackendStatus(true);

        updateDashboard();

    } catch (error) {

        console.error("Task API Error:", error);

        setBackendStatus(false);

        taskErrorMessage.textContent =
            "Unable to load tasks. Please check your connection or try again.";

        taskErrorState.hidden = false;

    } finally {

        taskLoadingState.hidden = true;

    }

}


// Retry loading tasks
retryTasksButton.addEventListener("click", fetchTasks);



/* =========================================
   STEP 4: RENDER TASK CARDS
========================================= */

function renderTasks(taskList) {

    taskGrid.innerHTML = "";

    taskList.forEach(function (task) {

        const card = document.createElement("article");

        card.classList.add("dashboard-task-card");

        card.innerHTML = `
            <div class="task-card-top">

                <span class="task-number">
                    TASK ${task.id}
                </span>

                <span class="task-status ${task.status}">
                    ${getStatusLabel(task.status)}
                </span>

            </div>

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <div class="task-card-actions">

                <button
                    type="button"
                    class="view-task-btn"
                    data-task-id="${task.id}"
                >
                    View Task
                </button>

               ${
    task.status === "completed"
    ? `
        <button
            type="button"
            class="undo-task-btn"
            data-undo-id="${task.id}"
        >
            Undo Completion
        </button>
    `
    : `
        <button
            type="button"
            class="complete-task-btn"
            data-complete-id="${task.id}"
        >
            Mark as Completed
        </button>
    `
}

            </div>
        `;

        taskGrid.appendChild(card);

    });

    emptyState.hidden = taskList.length !== 0;

}


/* =========================================
   STEP 5: UPDATE DASHBOARD PROGRESS
========================================= */

function updateProgress() {

    const totalTasks = internshipTasks.length;

    const completedTasks = internshipTasks.filter(function (task) {
        return task.status === "completed";
    }).length;

    const remainingTasks = totalTasks - completedTasks;

    const percentage = (completedTasks / totalTasks) * 100;

    totalTasksElement.textContent = totalTasks;

    completedTasksElement.textContent = completedTasks;

    remainingTasksElement.textContent = remainingTasks;

    progressPercentageElement.textContent =
        Number.isInteger(percentage)
            ? `${percentage}%`
            : `${percentage.toFixed(1)}%`;

    progressFill.style.width = `${percentage}%`;

    progressLabel.textContent =
        `${completedTasks} of ${totalTasks} tasks completed`;

}


/* =========================================
   STEP 6: UPDATE DASHBOARD
========================================= */

function updateDashboard() {

    // Preserve the user's current scroll position
    const currentScrollY = window.scrollY;
    const currentScrollX = window.scrollX;

    updateProgress();

    const searchTerm = taskSearchInput.value.toLowerCase().trim();

    const filteredTasks = internshipTasks.filter(function (task) {

        const matchesStatus =
            activeTaskFilter === "all" ||
            task.status === activeTaskFilter;

        const matchesSearch =
            `task ${task.id}`.includes(searchTerm) ||
        String(task.id).toLowerCase().includes(searchTerm) ||
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            getStatusLabel(task.status).toLowerCase().includes(searchTerm);

        return matchesStatus && matchesSearch;

    });

    renderTasks(filteredTasks);

    // Restore the scroll position after rendering
    window.scrollTo({
        top: currentScrollY,
        left: currentScrollX,
        behavior: "instant"
    });

}


/* =========================================
   STEP 7: TASK FILTERING
========================================= */
// Search tasks as the user types
taskSearchInput.addEventListener("input", updateDashboard);

taskFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        activeTaskFilter = button.dataset.filter;

        taskFilterButtons.forEach(function (filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        updateDashboard();

    });

});


/* =========================================
   STEP 8: TASK MODAL ELEMENTS
========================================= */

const taskModal = document.getElementById("task-modal");

const taskModalClose = document.getElementById("task-modal-close");

const taskModalOverlay = document.querySelector(".task-modal-overlay");

const taskModalNumber = document.getElementById("task-modal-number");

const taskModalStatus = document.getElementById("task-modal-status");

const taskModalTitle = document.getElementById("task-modal-title");

const taskModalDescription = document.getElementById("task-modal-description");

const taskModalObjective = document.getElementById("task-modal-objective");

const taskModalDeliverable = document.getElementById("task-modal-deliverable");

let lastFocusedTaskButton = null;


/* =========================================
   STEP 9: OPEN TASK DETAILS
========================================= */

function openTaskModal(task, viewButton) {

    taskModalNumber.textContent = `TASK ${task.id}`;

    taskModalStatus.textContent = getStatusLabel(task.status);

    taskModalStatus.className = `task-status ${task.status}`;

    taskModalTitle.textContent = task.title;

    taskModalDescription.textContent = task.description;

    taskModalObjective.textContent = task.objective;

    taskModalDeliverable.textContent = task.deliverable;

    lastFocusedTaskButton = viewButton;

    taskModal.hidden = false;

    document.body.style.overflow = "hidden";

    taskModalClose.focus();

}


/* =========================================
   STEP 10: CLOSE TASK DETAILS
========================================= */

function closeTaskModal() {

    taskModal.hidden = true;

    document.body.style.overflow = "";

    if (lastFocusedTaskButton && lastFocusedTaskButton.isConnected) {
        lastFocusedTaskButton.focus();
    }

}

taskModalClose.addEventListener("click", closeTaskModal);

taskModalOverlay.addEventListener("click", closeTaskModal);




/* =========================================
   STEP 11: API-POWERED TASK INTERACTIONS
========================================= */

taskGrid.addEventListener("click", async function (event) {

    // VIEW TASK DETAILS

    const viewButton = event.target.closest(".view-task-btn");

    if (viewButton) {

        const taskId = Number(viewButton.dataset.taskId);

        try {

            const response = await fetch(
                `${API_BASE_URL}/tasks/${taskId}`
            );

            if (!response.ok) {
                throw new Error("Unable to retrieve task details.");
            }

            const result = await response.json();

            if (!result.success || !result.data) {
                throw new Error("Invalid task response.");
            }

            const selectedTask = {
                ...result.data,
                previousStatus:
                    internshipTasks.find(task => task.id === taskId)?.previousStatus
                    || getPreviousStatus(result.data)
            };

            openTaskModal(selectedTask, viewButton);

        } catch (error) {

            console.error("View Task Error:", error);

            alert("Unable to load task details. Please try again.");

        }

        return;
    }


    // MARK TASK AS COMPLETED

    const completeButton = event.target.closest(".complete-task-btn");

    if (completeButton) {

        const taskId = Number(completeButton.dataset.completeId);

        const selectedTask = internshipTasks.find(
            task => task.id === taskId
        );

        if (!selectedTask || selectedTask.status === "completed") return;

        const previousStatus = selectedTask.status;

        completeButton.disabled = true;

        try {

            const response = await fetch(
                `${API_BASE_URL}/tasks/${taskId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: "completed"
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update task status.");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error("Task update failed.");
            }

            selectedTask.status = result.data.status;
            selectedTask.previousStatus = previousStatus;

            updateDashboard();

        } catch (error) {

            console.error("Complete Task Error:", error);

            alert("Unable to complete this task. Please try again.");

            completeButton.disabled = false;

        }

        return;
    }


    // UNDO TASK COMPLETION

    const undoButton = event.target.closest(".undo-task-btn");

    if (undoButton) {

        const taskId = Number(undoButton.dataset.undoId);

        const selectedTask = internshipTasks.find(
            task => task.id === taskId
        );

        if (!selectedTask || selectedTask.status !== "completed") return;

        const previousStatus = selectedTask.previousStatus || "not-started";

        undoButton.disabled = true;

        try {

            const response = await fetch(
                `${API_BASE_URL}/tasks/${taskId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: previousStatus
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Unable to restore task status.");
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error("Task restoration failed.");
            }

            selectedTask.status = result.data.status;

            updateDashboard();

        } catch (error) {

            console.error("Undo Task Error:", error);

            alert("Unable to undo task completion. Please try again.");

            undoButton.disabled = false;

        }

    }

});




/* =========================================
   STEP 12: CLOSE MODAL WITH ESCAPE KEY
========================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !taskModal.hidden) {
        closeTaskModal();
    }

});


/* =========================================
   STEP 13: TECHNOLOGY EXPLORER DATA
========================================= */


const technologies = {

    nextjs: {
        title: "Next.js",
        category: "FRONTEND FRAMEWORK",
        description: "Next.js is a React framework used to build modern web applications. It provides features such as file-based routing, server-side rendering, static site generation and performance optimization.",
        tools: [
            { name: "React", url: "https://react.dev/learn" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
            { name: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
            { name: "Node.js", url: "https://nodejs.org/en/learn" },
            { name: "Next.js Official Course", url: "https://nextjs.org/learn" }
        ]
    },

    vue: {
        title: "Vue.js",
        category: "FRONTEND FRAMEWORK",
        description: "Vue.js is a progressive JavaScript framework used to build interactive user interfaces and single-page applications. It is known for its approachable syntax and flexible component-based architecture.",
        tools: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics" },
            { name: "Vue Router", url: "https://router.vuejs.org/" },
            { name: "Vue.js Official Guide", url: "https://vuejs.org/guide/" }
        ]
    },

    angular: {
        title: "Angular",
        category: "FRONTEND FRAMEWORK",
        description: "Angular is a TypeScript-based web application framework developed by Google. It is commonly used to build large-scale, structured and maintainable enterprise applications.",
        tools: [
            { name: "TypeScript", url: "https://www.typescriptlang.org/docs/" },
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics" },
            { name: "RxJS", url: "https://rxjs.dev/guide/overview" },
            { name: "Angular Tutorials", url: "https://angular.dev/tutorials" }
        ]
    },

    backend: {
        title: "Backend Development",
        category: "SERVER-SIDE DEVELOPMENT",
        description: "Backend development focuses on the server-side of an application. It handles business logic, database operations, authentication and APIs, allowing the frontend to communicate with application data and services.",
        tools: [
            { name: "Node.js", url: "https://nodejs.org/en/learn" },
            { name: "Express.js", url: "https://expressjs.com/en/starter/installing.html" },
            { name: "Django", url: "https://docs.djangoproject.com/en/stable/intro/tutorial01/" },
            { name: "Flask", url: "https://flask.palletsprojects.com/en/stable/tutorial/" },
            { name: "Laravel", url: "https://laravel.com/docs" },
            { name: ".NET", url: "https://learn.microsoft.com/en-us/dotnet/" }
        ]
    }

};



/* =========================================
   STEP 14: SELECT TECHNOLOGY ELEMENTS
========================================= */

const technologyButtons = document.querySelectorAll(".technology-tab");

const technologyCategory = document.querySelector(".technology-category");

const technologyTitle = document.getElementById("technology-title");

const technologyDescription = document.getElementById("technology-description");

const technologyTools = document.getElementById("technology-tools");


/* =========================================
   STEP 15: DISPLAY TECHNOLOGY INFORMATION
========================================= */


function showTechnology(technologyKey) {

    const technology = technologies[technologyKey];

    if (!technology) return;

    technologyCategory.textContent = technology.category;

    technologyTitle.textContent = technology.title;

    technologyDescription.textContent = technology.description;

    technologyTools.innerHTML = "";

    technology.tools.forEach(function (tool) {

        const toolLink = document.createElement("a");

        toolLink.textContent = tool.name;
        toolLink.href = tool.url;
        toolLink.target = "_blank";
        toolLink.rel = "noopener noreferrer";
        toolLink.classList.add("technology-tool-link");

        technologyTools.appendChild(toolLink);

    });

}



/* =========================================
   STEP 16: TECHNOLOGY BUTTON EVENTS
========================================= */

technologyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const technologyKey = button.dataset.technology;

        technologyButtons.forEach(function (tab) {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        showTechnology(technologyKey);

    });

});


/* =========================================
   STEP 17: INITIALIZE DASHBOARD
========================================= */

// Load internship tasks from the backend API.

fetchTasks();
// Display Next.js information by default.

showTechnology("nextjs");
