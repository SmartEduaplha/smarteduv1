const express = require('express');
const router = express.Router();
const db = require('../database');
const jwt = require('jsonwebtoken');

// Middleware: Authenticate & Admin/Teacher check
const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);
    jwt.verify(token, "supersecretkey_smartedu_minimal", (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

const requireEditor = (req, res, next) => {
    if (req.user && (req.user.role === 'owner' || (req.user.role === 'teacher' && req.user.status === 'approved'))) {
        next();
    } else {
        res.status(403).json({ error: "Access denied. Teachers/Owners only." });
    }
};

// Start DB Helper Wrapper
const dbRun = (query, params) => new Promise((resolve, reject) => {
    db.run(query, params, function (err) { if (err) reject(err); else resolve(this); });
});
const dbGet = (query, params) => new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => { if (err) reject(err); else resolve(row); });
});
const dbAll = (query, params) => new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => { if (err) reject(err); else resolve(rows); });
});

// --- SEED ---
router.post('/seed', authenticate, requireEditor, async (req, res) => {
    try {
        // Check if subject exists
        const subject = await dbGet("SELECT * FROM subjects WHERE code = 'english'");
        if (!subject) {
            await dbRun("INSERT INTO subjects (name, code) VALUES (?, ?)", ['English', 'english']);
            const sub = await dbGet("SELECT id FROM subjects WHERE code = 'english'");
            await dbRun("INSERT INTO tracks (subjectId, name, code) VALUES (?, ?, ?)", [sub.id, 'Curriculum', 'curriculum']);
            await dbRun("INSERT INTO tracks (subjectId, name, code) VALUES (?, ?, ?)", [sub.id, 'Improve', 'improve']);
            await dbRun("INSERT INTO tracks (subjectId, name, code) VALUES (?, ?, ?)", [sub.id, 'Revision', 'revision']);
            return res.json({ message: "English subject and tracks seeded." });
        }
        res.json({ message: "Already seeded." });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- TRACKS & UNITS ---
router.get('/tracks', async (req, res) => {
    try {
        const rows = await dbAll("SELECT * FROM tracks");
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/tracks/:trackId/units', async (req, res) => {
    try {
        const rows = await dbAll("SELECT * FROM units WHERE trackId = ?", [req.params.trackId]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/units', authenticate, requireEditor, async (req, res) => {
    const { trackId, number, title } = req.body;
    try {
        await dbRun("INSERT INTO units (trackId, number, title) VALUES (?, ?, ?)", [trackId, number, title]);
        res.json({ message: "Unit created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- PARTS / SECTIONS ---
router.post('/parts', authenticate, requireEditor, async (req, res) => {
    const { unitId, number, title } = req.body;
    try {
        await dbRun("INSERT INTO parts (unitId, number, title) VALUES (?, ?, ?)", [unitId, number, title]);
        res.json({ message: "Part created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/sections', authenticate, requireEditor, async (req, res) => {
    const { partId, type, title, orderIndex } = req.body;
    try {
        await dbRun("INSERT INTO sections (partId, type, title, orderIndex) VALUES (?, ?, ?, ?)", [partId, type, title, orderIndex]);
        res.json({ message: "Section created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- SKILLS & CHAPTERS ---
router.post('/skill-items', authenticate, requireEditor, async (req, res) => {
    const { sectionId, type, title, orderIndex } = req.body;
    try {
        await dbRun("INSERT INTO skill_items (sectionId, type, title, orderIndex) VALUES (?, ?, ?, ?)", [sectionId, type, title, orderIndex]);
        res.json({ message: "Skill item created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- RESOURCES & EXAMS ---
router.post('/resources', authenticate, requireEditor, async (req, res) => {
    const { ownerType, ownerId, type, title, url } = req.body;
    try {
        await dbRun("INSERT INTO resources (ownerType, ownerId, type, title, url) VALUES (?, ?, ?, ?, ?)", [ownerType, ownerId, type, title, url]);
        res.json({ message: "Resource added" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/exams', authenticate, requireEditor, async (req, res) => {
    const { ownerType, ownerId, title } = req.body;
    try {
        await dbRun("INSERT INTO exams (ownerType, ownerId, title) VALUES (?, ?, ?)", [ownerType, ownerId, title]);
        res.json({ message: "Exam created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- TREE VIEW (Complex) ---
router.get('/units/:unitId/tree', async (req, res) => {
    const { unitId } = req.params;
    try {
        const unit = await dbGet("SELECT * FROM units WHERE id = ?", [unitId]);
        if (!unit) return res.status(404).json({ error: "Unit not found" });

        const parts = await dbAll("SELECT * FROM parts WHERE unitId = ?", [unitId]);

        for (const part of parts) {
            part.sections = await dbAll("SELECT * FROM sections WHERE partId = ? ORDER BY orderIndex", [part.id]);
            for (const section of part.sections) {
                // Attach resources to section
                section.resources = await dbAll("SELECT * FROM resources WHERE ownerType='section' AND ownerId=?", [section.id]);
                section.exams = await dbAll("SELECT * FROM exams WHERE ownerType='section' AND ownerId=?", [section.id]);

                if (section.type === 'skills') {
                    section.skill_items = await dbAll("SELECT * FROM skill_items WHERE sectionId = ? ORDER BY orderIndex", [section.id]);
                    // Attach resources/exams to skill items
                    for (const item of section.skill_items) {
                        item.resources = await dbAll("SELECT * FROM resources WHERE ownerType='skill_item' AND ownerId=?", [item.id]);
                        item.exams = await dbAll("SELECT * FROM exams WHERE ownerType='skill_item' AND ownerId=?", [item.id]);
                    }
                } else if (section.type === 'story') {
                    section.chapters = await dbAll("SELECT * FROM story_chapters WHERE sectionId = ?", [section.id]);
                    // Attach resources/exams to chapters
                    for (const chap of section.chapters) {
                        chap.resources = await dbAll("SELECT * FROM resources WHERE ownerType='story_chapter' AND ownerId=?", [chap.id]);
                        chap.exams = await dbAll("SELECT * FROM exams WHERE ownerType='story_chapter' AND ownerId=?", [chap.id]);
                    }
                }
            }
        }
        res.json({ ...unit, parts });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
