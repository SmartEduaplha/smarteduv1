const express = require('express');
const router = express.Router();
const db = require('../database');

// Helper to wrap db.all in promise
const dbAll = (query, params) => {
    return new Promise((resolve, reject) => {
        db.all(query, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

// GET /api/subjects - Get all subjects
router.get('/', async (req, res) => {
    try {
        const subjects = await dbAll("SELECT * FROM subjects");
        res.json(subjects);
    } catch (err) {
        console.error("Error fetching subjects:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// GET /api/subjects/:id - Get specific subject details (optional for now, good for world entry)
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const rows = await dbAll("SELECT * FROM subjects WHERE id = ?", [id]);
        if (rows.length === 0) return res.status(404).json({ error: "Subject not found" });
        res.json(rows[0]);
    } catch (err) {
        console.error("Error fetching subject:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
