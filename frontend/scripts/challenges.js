
/* =========================================
   TECHBRIDGE CHALLENGE HUB
   TASK 5
========================================= */

// STEP 1: CHALLENGE DATA

const challenges = window.techBridgeChallenges || [];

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