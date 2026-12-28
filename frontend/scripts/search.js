
const API_BASE_URL = "https://techbridge-task-api-sdut.onrender.com/api";

const searchInput = document.getElementById("global-search");
const searchSummary = document.getElementById("search-summary");

const taskResults = document.getElementById("task-search-results");
const challengeResults = document.getElementById("challenge-search-results");

const taskResultCount = document.getElementById("task-result-count");
const challengeResultCount = document.getElementById("challenge-result-count");

let internshipTasks = [];
let challenges = [];

let isLoading = true;
let taskLoadError = false;

// Fetch internship tasks from the existing backend API.
async function loadTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks`);

        if (!response.ok) {
            throw new Error("Unable to load internship tasks.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid task data received.");
        }

        internshipTasks = result.data;
        taskLoadError = false;

    } catch (error) {
        console.error("Task search error:", error);

        internshipTasks = [];
        taskLoadError = true;
    }
}

// Load challenge records from the existing Challenge Hub data.
function loadChallenges() {
    challenges = window.techBridgeChallenges || [];
}

function createResultCard(type, title, description, details, link) {
    const card = document.createElement("article");
    card.className = "global-search-card";

    const typeLabel = document.createElement("span");
    typeLabel.className = "search-result-type";
    typeLabel.textContent = type;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    const detail = document.createElement("small");
    detail.textContent = details;

    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.textContent = "View Resource";

    card.append(typeLabel, heading, paragraph, detail, anchor);

    return card;
}

function showLoadingState() {
    taskResults.innerHTML = `
        <p class="search-empty">Loading internship tasks...</p>
    `;

    challengeResults.innerHTML = `
        <p class="search-empty">Loading practical challenges...</p>
    `;

    searchSummary.textContent = "Loading available resources...";
}

function searchResources() {
    const term = searchInput.value.toLowerCase().trim();

    taskResults.innerHTML = "";
    challengeResults.innerHTML = "";

    if (isLoading) {
        showLoadingState();
        return;
    }

    if (taskLoadError) {
        taskResults.innerHTML = `
            <p class="search-empty">
                Unable to load internship tasks.
                Please check your connection and try again.
            </p>
        `;
        taskResultCount.textContent = "Unavailable";
    }

    if (!term) {
        searchSummary.textContent =
            "Enter a keyword to explore available resources.";

        if (!taskLoadError) {
            taskResultCount.textContent = "0 results";
        }

        challengeResultCount.textContent = "0 results";
        return;
    }

    const matchedTasks = internshipTasks.filter(task => {
        const searchableText = [
            `task ${task.id}`,
            task.id,
            task.title,
            task.description,
            task.objective,
            task.deliverable,
            task.status
        ].join(" ").toLowerCase();

        return searchableText.includes(term);
    });

    const matchedChallenges = challenges.filter(challenge => {
        const searchableText = [
            challenge.title,
            challenge.description,
            challenge.trackName,
            challenge.difficultyName,
            challenge.objective,
            challenge.outcome,
            challenge.deliverable,
            ...challenge.skills,
            ...challenge.tools
        ].join(" ").toLowerCase();

        return searchableText.includes(term);
    });

    matchedTasks.forEach(task => {
        if (!taskLoadError) {
            taskResults.appendChild(
                createResultCard(
                    "INTERNSHIP TASK",
                    task.title,
                    task.description,
                    `Task ${task.id} Â· ${task.status.replace("-", " ")}`,
                    "dashboard.html"
                )
            );
        }
    });

    matchedChallenges.forEach(challenge => {
        challengeResults.appendChild(
            createResultCard(
                "PRACTICAL CHALLENGE",
                challenge.title,
                challenge.description,
                `${challenge.trackName} Â· ${challenge.difficultyName}`,
                "challenges.html"
            )
        );
    });

    if (!taskLoadError) {
        taskResultCount.textContent =
            `${matchedTasks.length} result${matchedTasks.length === 1 ? "" : "s"}`;
    }

    challengeResultCount.textContent =
        `${matchedChallenges.length} result${matchedChallenges.length === 1 ? "" : "s"}`;

    const total = matchedTasks.length + matchedChallenges.length;

    searchSummary.textContent = taskLoadError
    ? `${matchedChallenges.length} practical challenge${matchedChallenges.length === 1 ? "" : "s"} available. Internship tasks could not be loaded.`
    : total
        ? `${total} matching resource${total === 1 ? "" : "s"} found.`
        : "No matching resources found. Try another keyword.";
}

searchInput.addEventListener("input", searchResources);

async function initializeSearch() {
    isLoading = true;
    showLoadingState();

    try {
        await Promise.all([
            loadTasks(),
            loadChallenges()
        ]);
    } finally {
        isLoading = false;
        searchResources();
    }
}

initializeSearch();


