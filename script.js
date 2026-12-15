
// ========================================
// TECHBRIDGE INTERACTIVE INTERNSHIP ROADMAP
// STEP 1: STORE THE INTERNSHIP TASKS
// ========================================

// Data Analytics tasks
const dataAnalyticsTasks = [
    {
        number: 1,
        title: "Data Cleaning Basics",
        day: 1,
        description: "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
        difficulty: "Beginner",
        icon: "🧹"
    },
    {
        number: 2,
        title: "Formulas & Pivot Tables",
        day: 4,
        description: "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
        difficulty: "Beginner",
        icon: "📊"
    },
    {
        number: 3,
        title: "Data Visualization",
        day: 8,
        description: "Create charts and a simple dashboard that communicate useful insights from a dataset.",
        difficulty: "Beginner → Intermediate",
        icon: "📈"
    },
    {
        number: 4,
        title: "Introduction to SQL",
        day: 11,
        description: "Practice basic SQL queries and use them to answer real-world questions about data.",
        difficulty: "Beginner → Intermediate",
        icon: "💻"
    },
    {
        number: 5,
        title: "SQL Joins & Aggregations",
        day: 15,
        description: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
        difficulty: "Intermediate",
        icon: "🗄️"
    },
    {
        number: 6,
        title: "Lookup Functions & Data Wrangling",
        day: 19,
        description: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
        difficulty: "Intermediate",
        icon: "🔍"
    },
    {
        number: 7,
        title: "Mini Analysis Project",
        day: 22,
        description: "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
        difficulty: "Intermediate",
        icon: "📋"
    },
    {
        number: 8,
        title: "Capstone Project",
        day: 26,
        description: "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
        difficulty: "Intermediate",
        icon: "🏆"
    }
];

// Web Development tasks
const webDevelopmentTasks = [
    {
        number: 1,
        title: "Build the TechBridge Homepage",
        day: 1,
        description: "Create the first version of the TechBridge website using HTML and CSS.",
        difficulty: "Beginner",
        icon: "🌐"
    },
    {
        number: 2,
        title: "Build the TechBridge Programs Experience",
        day: 4,
        description: "Create a Programs experience presenting TechBridge's available learning programs.",
        difficulty: "Beginner",
        icon: "📚"
    },
    {
        number: 3,
        title: "Build the Internship Tasks Experience",
        day: 8,
        description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
        difficulty: "Beginner → Intermediate",
        icon: "📝"
    },
    {
        number: 4,
        title: "Build an Interactive Internship Roadmap",
        day: 11,
        description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
        difficulty: "Beginner → Intermediate",
        icon: "⚡"
    },
    {
        number: 5,
        title: "Build the Intern Registration Experience",
        day: 15,
        description: "Create a professional registration and onboarding interface for TechBridge interns.",
        difficulty: "Intermediate",
        icon: "🧑‍💻"
    },
    {
        number: 6,
        title: "Build the Task Submission System",
        day: 19,
        description: "Create an interface through which interns can prepare and submit their task work.",
        difficulty: "Intermediate",
        icon: "📤"
    },
    {
        number: 7,
        title: "Build the Intern Dashboard",
        day: 22,
        description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
        difficulty: "Intermediate",
        icon: "📊"
    },
    {
        number: 8,
        title: "Build the Complete TechBridge Internship Platform",
        day: 26,
        description: "Combine the different components created during the internship into a complete TechBridge platform.",
        difficulty: "Intermediate",
        icon: "🚀"
    }
];


// ========================================
// STEP 2: SELECT HTML ELEMENTS
// ========================================

const taskGrid = document.getElementById("task-grid");
const trackTitle = document.getElementById("track-title");
const trackDescription = document.getElementById("track-description");


// ========================================
// STEP 3: CREATE THE RENDERING FUNCTION
// ========================================

function renderTasks(tasks) {

    // Clear the previous task cards
    taskGrid.innerHTML = "";

    // Loop through every task
    tasks.forEach(function(task) {

        // Create a new task card
        const taskCard = document.createElement("article");

        // Add the task card CSS classes
        taskCard.classList.add("internship-task-card");

        // Insert the task information into the card
        taskCard.innerHTML = `
            <div class="task-card-header">
                <span class="task-number">TASK ${String(task.number).padStart(2, "0")}</span>
                <span class="task-day">DAY ${task.day}</span>
            </div>

            <div class="task-icon">
                ${task.icon}
            </div>

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <div class="task-card-footer">
                <span class="task-level">${task.difficulty}</span>
            </div>
        `;

        // Add the completed card to the task grid
        taskGrid.appendChild(taskCard);

    });

}
// Display Data Analytics tasks when the page loads
renderTasks(dataAnalyticsTasks);


// ========================================
// STEP 4: TRACK CONFIGURATION
// ========================================

const tracks = {
    dataAnalytics: {
        title: "Data Analytics",
        description: "Learn to clean, analyze and visualize data using practical tools and techniques.",
        tasks: dataAnalyticsTasks
    },

    webDevelopment: {
        title: "Web Development",
        description: "Learn to design and build modern websites using HTML, CSS and JavaScript.",
        tasks: webDevelopmentTasks
    }
};


// ========================================
// STEP 5: SWITCH BETWEEN TRACKS
// ========================================

function switchTrack(trackName) {

    // Get the selected track
    const selectedTrack = tracks[trackName];

    // Stop if the track does not exist
    if (!selectedTrack) {
        return;
    }

    // Update the selected track information
    trackTitle.textContent = selectedTrack.title;
    trackDescription.textContent = selectedTrack.description;

    // Display the selected track's tasks
    renderTasks(selectedTrack.tasks);

    // Update the active track button
    document.querySelectorAll(".track-button").forEach(function(button) {

        const isActive = button.dataset.track === trackName;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);

    });

}


// ========================================
// STEP 6: LISTEN FOR TRACK SELECTIONS
// ========================================

const trackButtons = document.querySelectorAll(".track-button");

trackButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedTrackName = button.dataset.track;

        switchTrack(selectedTrackName);

    });

});
