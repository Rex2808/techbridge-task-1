# DEVELOPER NOTE
## TechBridge Web Development Internship — Task 7
**Project:** TechBridge Task Management API

### 1. Project Overview
Task 7 involved transforming the existing TechBridge Intern Dashboard from a frontend-only application into an API-powered task management system.

The objective was to develop a backend using Node.js and Express.js, expose REST API endpoints, and integrate the backend with the existing dashboard.

### 2. Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- CORS
- JSON
- Nodemon

### 3. Backend Implementation
Developed an Express REST API with the following endpoints:

| Method | Endpoint | Function |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/tasks` | Retrieve all internship tasks |
| GET | `/api/tasks/:id` | Retrieve an individual task |
| PUT | `/api/tasks/:id` | Update task status |

Task information is stored in `backend/data/tasks.json`.

### 4. Frontend Integration
Connected the existing Task 6 dashboard to the backend using JavaScript `fetch()`.

Implemented:
- Dynamic task retrieval and rendering.
- Individual task information retrieval.
- Task status updates.
- Mark as Completed and Undo Completion functionality.
- Automatic progress calculations.
- Task filtering.
- Loading and error states.
- Backend connection status indicator.
- Retry functionality when the backend is unavailable.

### 5. Testing and Validation
The following functionality was tested successfully:

- Retrieving all eight internship tasks.
- Retrieving individual task details.
- Updating task statuses.
- Preserving task status history across page refreshes.
- Restoring previous task statuses.
- Handling nonexistent task requests with HTTP 404.
- Rejecting invalid task statuses with HTTP 400.
- Handling backend disconnection and recovery.
- Updating dashboard statistics dynamically.

### 6. Data Persistence
Task information and status updates are stored in a JSON file, allowing changes to remain available after server restarts.

### 7. Project Repository
GitHub: https://github.com/Rex2808/techbridge-task-1

**Latest Commit:** `7cfbb49`

### 8. Conclusion
Task 7 provided practical experience in backend development, REST API design, frontend-backend communication, asynchronous JavaScript, data persistence and error handling.

The project demonstrates the integration of a Node.js and Express backend with an existing frontend application.

**Project Status:** Completed

**Internship:** TechBridge Web Development Internship