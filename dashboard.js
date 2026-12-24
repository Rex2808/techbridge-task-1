
/* =========================================
   TECHBRIDGE INTERN DASHBOARD
   TASK 6
========================================= */


/* =========================================
   STEP 1: INTERNSHIP TASK DATA
========================================= */

const internshipTasks = [
    {
        id: 1,
        title: "Build the TechBridge Homepage",
        description: "Create a responsive homepage introducing TechBridge and its services.",
        status: "completed",
        objective: "Build the main landing page with navigation, hero section and essential website information.",
        deliverable: "A responsive TechBridge homepage."
    },
    {
        id: 2,
        title: "Build the TechBridge Programs Experience",
        description: "Develop a Programs page showcasing the official TechBridge internship programs.",
        status: "completed",
        objective: "Create a clear programs experience that introduces visitors to the available programs.",
        deliverable: "A responsive Programs page."
    },
    {
        id: 3,
        title: "Build the Internship Tasks Experience",
        description: "Create a page presenting internship assignments and their descriptions.",
        status: "completed",
        objective: "Help interns understand the tasks assigned throughout the internship.",
        deliverable: "A responsive Internship Tasks page."
    },
    {
        id: 4,
        title: "Build the Interactive Internship Roadmap",
        description: "Create an interactive roadmap for Data Analytics and Web Development.",
        status: "completed",
        objective: "Allow interns to explore tasks across both learning tracks without reloading the page.",
        deliverable: "An interactive two-track internship roadmap."
    },
    {
        id: 5,
        title: "Build the TechBridge Challenge Hub",
        description: "Create an interactive catalogue of practical challenges across two learning tracks.",
        status: "completed",
        objective: "Allow users to search, filter and explore challenge details.",
        deliverable: "A responsive Challenge Hub with filters and detail modals."
    },
    {
        id: 6,
        title: "Build the TechBridge Intern Dashboard",
        description: "Develop an interactive dashboard for monitoring internship progress and exploring technologies.",
        status: "in-progress",
        previousStatus: "in-progress",
        objective: "Build a dashboard with task tracking, progress calculations and an interactive technology explorer.",
        deliverable: "A responsive and interactive TechBridge Intern Dashboard."
    },
    {
        id: 7,
        title: "Upcoming Internship Task",
        description: "This assignment will be updated when the official Task 7 brief is released.",
        status: "not-started",
        previousStatus: "not-started",
        objective: "Awaiting the official Task 7 requirements.",
        deliverable: "To be determined."
    },
    {
        id: 8,
        title: "Upcoming Internship Task",
        description: "This assignment will be updated when the official Task 8 brief is released.",
        status: "not-started",
        previousStatus: "not-started",
        objective: "Awaiting the official Task 8 requirements.",
        deliverable: "To be determined."
    }
];



/* STEP 18: LOAD SAVED TASK PROGRESS */

const savedProgress = localStorage.getItem("techbridgeTaskProgress");

if (savedProgress) {

    try {

        const savedTasks = JSON.parse(savedProgress);

        internshipTasks.forEach(function (task) {

            const savedTask = savedTasks.find(function (saved) {
                return saved.id === task.id;
            });

            if (savedTask) {
                task.status = savedTask.status;

                task.previousStatus =
                    savedTask.previousStatus ||
                    (task.id === 6 ? "in-progress" : "not-started");
            }

        });

    } catch (error) {

        console.error("Unable to load saved task progress:", error);

    }

}



// STEP 19: SAVE TASK PROGRESS

function saveTaskProgress() {

    localStorage.setItem(
        "techbridgeTaskProgress",
        JSON.stringify(internshipTasks)
    );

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

    updateProgress();

    const filteredTasks = internshipTasks.filter(function (task) {

        return activeTaskFilter === "all" ||
            task.status === activeTaskFilter;

    });

    renderTasks(filteredTasks);

}


/* =========================================
   STEP 7: TASK FILTERING
========================================= */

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



// STEP 11: TASK GRID INTERACTIONS

taskGrid.addEventListener("click", function (event) {

    // VIEW TASK DETAILS

    const viewButton = event.target.closest(".view-task-btn");

    if (viewButton) {

        const taskId = Number(viewButton.dataset.taskId);

        const selectedTask = internshipTasks.find(function (task) {
            return task.id === taskId;
        });

        if (!selectedTask) return;

        openTaskModal(selectedTask, viewButton);

        return;
    }


    // MARK TASK AS COMPLETED

    const completeButton = event.target.closest(".complete-task-btn");

    if (completeButton) {

        const taskId = Number(completeButton.dataset.completeId);

        const selectedTask = internshipTasks.find(function (task) {
            return task.id === taskId;
        });

        if (!selectedTask || selectedTask.status === "completed") return;

        selectedTask.previousStatus = selectedTask.status;
        selectedTask.status = "completed";

        saveTaskProgress();
        updateDashboard();

        return;
    }


    // UNDO TASK COMPLETION

    const undoButton = event.target.closest(".undo-task-btn");

    if (undoButton) {

        const taskId = Number(undoButton.dataset.undoId);

        const selectedTask = internshipTasks.find(function (task) {
            return task.id === taskId;
        });

        if (!selectedTask || selectedTask.status !== "completed") return;

        selectedTask.status = selectedTask.previousStatus || "not-started";

        saveTaskProgress();
        updateDashboard();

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

// Display all internship tasks and calculate progress.

updateDashboard();

// Display Next.js information by default.

showTechnology("nextjs");
