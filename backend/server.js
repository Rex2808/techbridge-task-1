
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Task data file
const tasksFilePath = path.join(__dirname, "data", "tasks.json");

// Read tasks from JSON file
function readTasks() {
    const tasksData = fs.readFileSync(tasksFilePath, "utf8");
    return JSON.parse(tasksData);
}

// Save tasks to JSON file
function saveTasks(tasks) {
    fs.writeFileSync(
        tasksFilePath,
        JSON.stringify(tasks, null, 2)
    );
}

// Welcome route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the TechBridge Task Management API"
    });
});

// GET all tasks
app.get("/api/tasks", (req, res) => {
    try {
        const tasks = readTasks();

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve tasks"
        });
    }
});

// GET a single task
app.get("/api/tasks/:id", (req, res) => {
    try {
        const tasks = readTasks();

        const task = tasks.find(
            task => task.id === Number(req.params.id)
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve task"
        });
    }
});


// PUT update task status
app.put("/api/tasks/:id", (req, res) => {
    try {
        const tasks = readTasks();

        const taskIndex = tasks.findIndex(
            task => task.id === Number(req.params.id)
        );

        if (taskIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const { status } = req.body;

        const validStatuses = [
            "completed",
            "in-progress",
            "not-started"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status"
            });
        }

        const task = tasks[taskIndex];

        // Save the previous status before completing a task.
        if (status === "completed" && task.status !== "completed") {
            task.previousStatus = task.status;
        }

        // Restore or update the task status.
        if (status !== "completed") {
            task.status = status;

            // Clear the saved previous status after restoration.
            delete task.previousStatus;
        } else {
            task.status = "completed";
        }

        saveTasks(tasks);

        res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            data: task
        });

    } catch (error) {
        console.error("Update Task Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update task"
        });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`TechBridge API running at http://localhost:${PORT}`);
});
