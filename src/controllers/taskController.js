const { Stats } = require("fs");
const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../../data/tasks.json");

const readTasks = async () => {
    const raw = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw);
};

const writeTasks = async (tasks) => {
    await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2))
}

const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, assignee } = req.body || {};

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ error: "title alanı zorunludur!" })
        }

        const tasks = await readTasks();
        const now = new Date().toISOString();

        const newTasks = {
            id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
            title: title.trim(),
            description: description || "",
            status: status || "pending",
            priority: priority || "medium",
            assignee: assignee || null,
            createdAt: now,
            updatedAt: now,
        };

        tasks.push(newTasks);
        await writeTasks(tasks);

        res.status(201).json(newTasks);
    }
    catch (err) {
        next(err);
    };
}

const getAllTasks = async (req, res, next) => {
    try {
        const tasks = await readTasks();
        res.status(200).json(tasks);
    }
    catch (err) {
        next(err);
    }
};

const getTaskById = async (req, res, next) => {
    try {
        const tasks = await readTasks();
        const task = tasks.find((t) => t.id === Number(req.params.id));

        if (!task) {
            return res.status(404).json({ erron: "Görev Bulunamadı!" });
        }

        res.status(200).json(task);
    }
    catch (err) {
        next(err);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const tasks = await readTasks();
        const index = tasks.findIndex((t) => t.id === Number(req.params.id));

        if (index === -1) {
            return res.status(404).json({ error: "Görev Bulunamadı!" })
        }

        const { title, description, status, priority, assignee } = req.body || {};

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({ error: "title boş olamaz!" });
        }
        const current = tasks[index];
        tasks[index] = {
            ...current,
            title: title !== undefined ? title.trim() : current.title,
            description: description !== undefined ? description : current.description,
            status: status !== undefined ? status : current.status,
            priority: priority !== undefined ? process : current.priority,
            assignee: assignee != undefined ? assignee : current.assignee,
            updatedAt: new Date().toISOString()
        };
        await writeTasks(tasks);
        res.status(200).json(tasks[index])
    }
    catch (err) {
        next(err);
    }
}

const deleteTask = async (req, res, next) => {
    try {
        const tasks = await readTasks();
        const index = tasks.findIndex((t) => t.id === Number(req.params.id))

        if (index === -1) {
            res.status(404).json({ error: "Görev Bulunamadı!" });
        }

        const [deleted] = tasks.splice(index, 1)
        await writeTasks(tasks)

        res.status(200).json({ message: "Görev silindi", task: deleted })
    }
    catch (err) {
        next(err)
    }
}

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };