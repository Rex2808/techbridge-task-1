# TechBridge Intern Management Platform

A responsive web-based internship management platform designed to help interns explore learning resources, manage internship tasks, monitor progress, and practise practical skills.

## Project Overview

The TechBridge Intern Management Platform brings together internship task management, progress tracking, practical coding challenges, and learning resources in one place.

The platform integrates the original TechBridge website, Internship Dashboard, Challenge Hub, and a REST API into a unified experience.

## Features

### 1. Landing Page
- Professional TechBridge landing page.
- Platform overview and statistics.
- Navigation to the platform's major sections.

### 2. Internship Dashboard
- Displays all eight internship tasks.
- Tracks overall internship progress.
- Displays task completion status.
- Filters tasks by status.
- Searches tasks by keyword or task number.
- Views individual task details.
- Updates task status.
- Supports completion and undo-completion actions.

### 3. Practical Challenge Hub
- Data Analytics challenges.
- Web Development challenges.
- Difficulty-based filtering.
- Track-based filtering.
- Challenge search functionality.
- Challenge descriptions, objectives, skills, and deliverables.

### 4. Unified Search
- Searches internship tasks and practical challenges.
- Displays results in separate sections.
- Searches relevant descriptions, skills, objectives, and tools.
- Displays matching result counts.
- Provides links to the relevant platform sections.
- Includes loading and error states.
- Supports challenge searches when the backend is unavailable.

### 5. Responsive Design
- Desktop, tablet, and mobile layouts.
- Mobile hamburger navigation.
- Responsive result cards.
- Consistent navigation across platform pages.

### 6. REST API
- Retrieves all internship tasks.
- Retrieves individual tasks.
- Updates task statuses.
- Persists task data using JSON file storage.

## Technology Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- Fetch API

**Backend**
- Node.js
- Express.js 5
- CORS
- Nodemon

**Data Storage**
- JSON file storage

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- VS Code Live Server

## Project Structure

```text
techbridge-task-1/
│
├── assets/
│   └── images/
│       └── techbridge-logo.png
│
├── backend/
│   ├── data/
│   │   └── tasks.json
│   ├── API_DOCUMENTATION.md
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── challenges.html
│   ├── programs.html
│   ├── tasks.html
│   ├── search.html
│   │
│   ├── styles/
│   │   └── style.css
│   │
│   └── scripts/
│       ├── challenges.js
│       ├── challenge-data.js
│       ├── dashboard.js
│       ├── navigation.js
│       ├── script.js
│       ├── search.js
│       └── theme.js
│
├── .gitignore
├── DEVELOPER_NOTE.md
└── README.md
```

## Installation and Setup

### Prerequisites

Ensure you have installed:

- Node.js
- npm
- Visual Studio Code
- VS Code Live Server extension

### 1. Clone the Repository

```bash
git clone https://github.com/Rex2808/techbridge-task-1.git
```

### 2. Navigate into the Project

```bash
cd techbridge-task-1
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Start the Backend Server

For development:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend API runs at:

`http://localhost:3000`

### 5. Start the Frontend

Open the project in Visual Studio