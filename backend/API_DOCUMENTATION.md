
# TechBridge Task Management API

## Overview

The TechBridge Task Management API is a REST API
built with Node.js and Express.js.

It provides task information to the TechBridge
Intern Dashboard and allows task statuses to
be updated.

## Base URL

http://localhost:3000

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | API welcome message |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a specific task |
| PUT | /api/tasks/:id | Update a task status |

## 1. GET /

Returns a welcome message confirming that the API
is running.

## 2. GET /api/tasks

Returns all eight internship tasks.

Successful response includes:
- success
- count
- data

## 3. GET /api/tasks/:id

Returns a specific task using its ID.

Possible responses:
- 200: Task retrieved successfully.
- 404: Task not found.
- 500: Server error.

## 4. PUT /api/tasks/:id

Updates the status of an existing task.

### Request body

{
  "status": "completed"
}

### Supported statuses

- completed
- in-progress
- not-started

### Behaviour

When a task is marked completed, the API saves
its previous status.

When the task is restored, the previous status
is returned and the saved previousStatus field
is removed.

### Possible responses

- 200: Task updated successfully.
- 400: Invalid task status.
- 404: Task not found.
- 500: Server error.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- CORS
- Nodemon

## Data Storage

Task information is stored in:

data/tasks.json

The API reads and writes task information to
this JSON file.

## Frontend Integration

The frontend communicates with the backend
using JavaScript fetch().

The dashboard supports:
- Dynamic task loading
- Task filtering
- Viewing task details
- Updating task status
- Progress calculations
- Loading and error states
- Backend connection monitoring
