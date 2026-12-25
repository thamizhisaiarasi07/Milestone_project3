
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

// 1. Middleware
app.use(cors());
app.use(express.json());

// 2. MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(error => {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
});

// 3. Category Schema
const categorySchema = new mongoose.Schema({
    categoryId: Number,
    name: String,
    description: String
});

const Category = mongoose.model("Category", categorySchema, "categories");

// 4. User Schema
const userSchema = new mongoose.Schema({
    userId: Number,
    name: String,
    email: String,
    role: String
});

const User = mongoose.model("User", userSchema, "users");

// 5. Task Schema
const taskSchema = new mongoose.Schema({
    taskId: Number,
    title: String,
    description: String,
    userId: Number,
    categoryId: Number,
    dueDate: String,
    status: {
        type: String,
        default: "Pending"
    }
});

const Task = mongoose.model("Task", taskSchema, "tasks");

// 6. Health Check
app.get("/", (req, res) => {
    res.send("Task Management System is running successfully.");
});

// 7. Add Category
app.post("/categories", async (req, res) => {
    try {
        const category = new Category(req.body);
        await category.save();

        res.json({ message: "Category saved successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 8. Fetch All Categories
app.get("/categories", async (req, res) => {
    try {
        const output = await Category.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 9. Fetch Category by ID
app.get("/categories/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const category = await Category.findOne({ categoryId: idd });

        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }

        res.json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 10. Delete Category
app.delete("/categories/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await Category.findOneAndDelete({ categoryId: idd });

        if (!result) {
            return res.status(404).json({ error: "Category not found" });
        }

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 11. Add User
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.json({ message: "User saved successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 12. Fetch All Users
app.get("/users", async (req, res) => {
    try {
        const output = await User.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 13. Fetch User by ID
app.get("/users/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const user = await User.findOne({ userId: idd });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 14. Delete User
app.delete("/users/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await User.findOneAndDelete({ userId: idd });

        if (!result) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 15. Add Task
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();

        res.json({
            message: "Task saved successfully",
            task: task
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 16. Fetch All Tasks
app.get("/tasks", async (req, res) => {
    try {
        const output = await Task.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 17. Fetch Task by ID
app.get("/tasks/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const task = await Task.findOne({ taskId: idd });

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 18. Delete Task
app.delete("/tasks/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await Task.findOneAndDelete({ taskId: idd });

        if (!result) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
