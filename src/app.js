const express = require("express");
const logger = require("./middlwares/logger");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.json({ message: "TaskFlow API çalışıyor" });
});

app.use("/tasks", taskRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Endpoint Bulunamadı!" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Geçersiz JSON formatı!" });
    }

    console.error(err);
    res.status(500).json({ error: "Sunucu hatası!" })
});

module.exports = app;
