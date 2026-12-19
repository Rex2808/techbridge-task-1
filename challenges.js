
/* =========================================
   TECHBRIDGE CHALLENGE HUB
   TASK 5
========================================= */

// STEP 1: CHALLENGE DATA

const challenges = [

    // DATA ANALYTICS CHALLENGES

    {
        id: "sales-analysis",
        title: "Sales Performance Analysis",
        track: "data-analytics",
        trackName: "Data Analytics",
        difficulty: "beginner",
        difficultyName: "Beginner",
        icon: "📊",
        description: "Analyze a sample sales dataset to discover revenue trends, identify top-performing products and understand business performance.",
        outcome: "A sales analysis report highlighting important business insights.",
        objective: "Examine sales records to understand revenue patterns, compare product performance and identify opportunities for business improvement.",
        skills: ["Data cleaning", "Spreadsheet formulas", "Basic data analysis"],
        tools: ["Microsoft Excel", "Google Sheets"],
        deliverable: "A cleaned sales dataset and a short report presenting at least three useful business insights.",
        duration: "2–3 hours"
    },

    {
        id: "customer-insights",
        title: "Customer Insights Report",
        track: "data-analytics",
        trackName: "Data Analytics",
        difficulty: "beginner",
        difficultyName: "Beginner",
        icon: "👥",
        description: "Examine customer information to understand buying patterns, customer preferences and purchasing behaviour.",
        outcome: "A customer insights report with useful recommendations for the business.",
        objective: "Explore customer records and identify patterns in customer preferences, purchasing behaviour and customer segments.",
        skills: ["Data sorting", "Data filtering", "Spreadsheet analysis"],
        tools: ["Microsoft Excel", "Google Sheets"],
        deliverable: "A customer insights report containing findings and practical recommendations.",
        duration: "2–3 hours"
    },

    {
        id: "business-dashboard",
        title: "Business Performance Dashboard",
        track: "data-analytics",
        trackName: "Data Analytics",
        difficulty: "intermediate",
        difficultyName: "Intermediate",
        icon: "📈",
        description: "Transform business data into meaningful charts and create a dashboard that communicates key performance indicators.",
        outcome: "An interactive or well-organized business performance dashboard.",
        objective: "Use business data to build a dashboard that communicates important performance indicators and trends.",
        skills: ["Data visualization", "Pivot Tables", "Dashboard design"],
        tools: ["Microsoft Excel", "Google Sheets"],
        deliverable: "A business dashboard featuring relevant charts and performance indicators.",
        duration: "3–4 hours"
    },

    // WEB DEVELOPMENT CHALLENGES

    {
        id: "landing-page",
        title: "Responsive Business Landing Page",
        track: "web-development",
        trackName: "Web Development",
        difficulty: "beginner",
        difficultyName: "Beginner",
        icon: "🌐",
        description: "Design and build a professional landing page for a fictional business using HTML and CSS.",
        outcome: "A responsive landing page that works across desktop, tablet and mobile.",
        objective: "Create a landing page that introduces a fictional business, presents its services and encourages visitors to take action.",
        skills: ["HTML5", "CSS3", "Responsive design"],
        tools: ["Visual Studio Code", "Chrome browser"],
        deliverable: "A complete responsive landing page with a header, hero section, services and contact information.",
        duration: "3–4 hours"
    },

    {
        id: "contact-form",
        title: "Interactive Contact Form",
        track: "web-development",
        trackName: "Web Development",
        difficulty: "intermediate",
        difficultyName: "Intermediate",
        icon: "📝",
        description: "Build a contact form with input validation and clear feedback messages for visitors.",
        outcome: "A functional contact form with validation and user-friendly feedback.",
        objective: "Create a form that accepts visitor information, validates required fields and displays appropriate feedback.",
        skills: ["HTML forms", "JavaScript", "Form validation"],
        tools: ["HTML", "CSS", "JavaScript", "Visual Studio Code"],
        deliverable: "A responsive contact form with working client-side validation and success or error messages.",
        duration: "3–4 hours"
    },

    {
        id: "product-showcase",
        title: "Product Showcase Website",
        track: "web-development",
        trackName: "Web Development",
        difficulty: "intermediate",
        difficultyName: "Intermediate",
        icon: "🛍️",
        description: "Create a product showcase website that presents products with clear information and engaging layouts.",
        outcome: "A responsive product catalogue interface with organized product information.",
        objective: "Build a product display interface that allows visitors to explore products and view their descriptions and prices.",
        skills: ["HTML", "CSS Grid", "JavaScript DOM manipulation"],
        tools: ["Visual Studio Code", "HTML", "CSS", "JavaScript"],
        deliverable: "A responsive product showcase page with product cards and organized product information.",
        duration: "3–4 hours"
    }

];

// STEP 2: SELECT HTML ELEMENTS

const challengeGrid = document.getElementById("challenge-grid");
const trackFilter = document.getElementById("track-filter");
const difficultyFilter = document.getElementById("difficulty-filter");
const challengeSearch = document.getElementById("challenge-search");
const challengeCount = document.getElementById("challenge-count");
const noChallenges = document.getElementById("no-challenges");
const resetFilters = document.getElementById("reset-filters");

// STEP 3: RENDER CHALLENGE CARDS

function renderChallenges(challengeList) {
    challengeGrid.innerHTML = "";

    challengeList.forEach(function (challenge) {
        const card = document.createElement("article");
        card.classList.add("challenge-card");

        card.innerHTML = `
            <div class="challenge-card-top">
                <span class="challenge-track ${
                    challenge.track === "data-analytics"
                        ? "analytics-track"
                        : "web-track"
                }">
                    ${challenge.trackName}
                </span>

                <span class="challenge-difficulty ${challenge.difficulty}">
                    ${challenge.difficultyName}
                </span>
            </div>

            <div class="challenge-icon">${challenge.icon}</div>

            <h3>${challenge.title}</h3>

            <p>${challenge.description}</p>

            <div class="challenge-outcome">
                <strong>Expected Outcome</strong>
                <p>${challenge.outcome}</p>
            </div>

            <button
                type="button"
                class="btn btn-primary view-challenge"
                data-challenge-id="${challenge.id}"
            >
                View Challenge →
            </button>
        `;

        challengeGrid.appendChild(card);
    });

    challengeCount.textContent = challengeList.length;
    noChallenges.hidden = challengeList.length !== 0;
}

// Display all challenges when the page loads
renderChallenges(challenges);

// STEP 4: FILTER CHALLENGES

function filterChallenges() {
    const selectedTrack = trackFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    const searchTerm = challengeSearch.value.toLowerCase().trim();

    const filteredChallenges = challenges.filter(function (challenge) {

        const matchesTrack =
            selectedTrack === "all" ||
            challenge.track === selectedTrack;

        const matchesDifficulty =
            selectedDifficulty === "all" ||
            challenge.difficulty === selectedDifficulty;

        const matchesSearch =
            challenge.title.toLowerCase().includes(searchTerm) ||
            challenge.description.toLowerCase().includes(searchTerm) ||
            challenge.trackName.toLowerCase().includes(searchTerm);

        return matchesTrack && matchesDifficulty && matchesSearch;
    });

    renderChallenges(filteredChallenges);
}

// STEP 5: FILTER EVENT LISTENERS

trackFilter.addEventListener("change", filterChallenges);

difficultyFilter.addEventListener("change", filterChallenges);

challengeSearch.addEventListener("input", filterChallenges);

// STEP 6: RESET FILTERS

resetFilters.addEventListener("click", function () {
    trackFilter.value = "all";
    difficultyFilter.value = "all";
    challengeSearch.value = "";

    renderChallenges(challenges);
});


// STEP 7: SELECT MODAL ELEMENTS

const challengeModal = document.getElementById("challenge-modal");
const modalClose = document.getElementById("modal-close");
const modalOverlay = document.querySelector(".challenge-modal-overlay");

const modalTrack = document.getElementById("modal-track");
const modalDifficulty = document.getElementById("modal-difficulty");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalObjective = document.getElementById("modal-objective");
const modalSkills = document.getElementById("modal-skills");
const modalTools = document.getElementById("modal-tools");
const modalDeliverable = document.getElementById("modal-deliverable");
const modalDuration = document.getElementById("modal-duration");


// STEP 8: OPEN CHALLENGE DETAILS

challengeGrid.addEventListener("click", function (event) {

    const viewButton = event.target.closest(".view-challenge");

    if (!viewButton) return;

    const challengeId = viewButton.dataset.challengeId;

    const challenge = challenges.find(function (item) {
        return item.id === challengeId;
    });

    if (!challenge) return;

    modalTrack.textContent = challenge.trackName;
    modalTrack.className = "challenge-track " +
        (challenge.track === "data-analytics"
            ? "analytics-track"
            : "web-track");

    modalDifficulty.textContent = challenge.difficultyName;
    modalDifficulty.className =
        "challenge-difficulty " + challenge.difficulty;

    modalTitle.textContent = challenge.title;
    modalDescription.textContent = challenge.description;
    modalObjective.textContent = challenge.objective;
    modalDeliverable.textContent = challenge.deliverable;
    modalDuration.textContent = challenge.duration;

    modalSkills.innerHTML = challenge.skills
        .map(skill => `<li>${skill}</li>`)
        .join("");

    modalTools.innerHTML = challenge.tools
        .map(tool => `<li>${tool}</li>`)
        .join("");

   lastFocusedButton = viewButton;

  challengeModal.hidden = false;
  document.body.style.overflow = "hidden";

modalClose.focus();
});


// STEP 9: CLOSE CHALLENGE DETAILS

let lastFocusedButton = null;

function closeChallengeModal() {
    challengeModal.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedButton) {
        lastFocusedButton.focus();
    }
}

modalClose.addEventListener("click", closeChallengeModal);

modalOverlay.addEventListener("click", closeChallengeModal);


// STEP 10: CLOSE MODAL WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !challengeModal.hidden) {
        closeChallengeModal();
    }
});