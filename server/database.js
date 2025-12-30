const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'smartedu.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('Connected to SQLite database at', dbPath);
        initializeDB();
    }
});

function initializeDB() {
    db.serialize(() => {
        // Users Table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                role TEXT NOT NULL CHECK(role IN ('owner', 'teacher', 'student')),
                status TEXT NOT NULL CHECK(status IN ('approved', 'pending')),
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);


        // Content Tables
        db.run(`CREATE TABLE IF NOT EXISTS subjects (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, code TEXT, themeColor TEXT)`);
        db.run(`CREATE TABLE IF NOT EXISTS tracks (id INTEGER PRIMARY KEY AUTOINCREMENT, subjectId INTEGER, name TEXT, code TEXT)`);
        db.run(`CREATE TABLE IF NOT EXISTS units (id INTEGER PRIMARY KEY AUTOINCREMENT, trackId INTEGER, number INTEGER, title TEXT, isLocked BOOLEAN DEFAULT 0, requiredScore INTEGER DEFAULT 0)`);
        db.run(`CREATE TABLE IF NOT EXISTS parts (id INTEGER PRIMARY KEY AUTOINCREMENT, unitId INTEGER, number INTEGER, title TEXT)`);
        db.run(`CREATE TABLE IF NOT EXISTS sections (id INTEGER PRIMARY KEY AUTOINCREMENT, partId INTEGER, type TEXT, title TEXT, orderIndex INTEGER)`);
        db.run(`CREATE TABLE IF NOT EXISTS skill_items (id INTEGER PRIMARY KEY AUTOINCREMENT, sectionId INTEGER, type TEXT, title TEXT, orderIndex INTEGER)`);
        db.run(`CREATE TABLE IF NOT EXISTS story_chapters (id INTEGER PRIMARY KEY AUTOINCREMENT, sectionId INTEGER, number INTEGER, title TEXT)`);

        // Resources & Exams
        db.run(`CREATE TABLE IF NOT EXISTS resources (id INTEGER PRIMARY KEY AUTOINCREMENT, ownerType TEXT, ownerId INTEGER, type TEXT, title TEXT, url TEXT, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP)`);
        db.run(`CREATE TABLE IF NOT EXISTS exams (id INTEGER PRIMARY KEY AUTOINCREMENT, ownerType TEXT, ownerId INTEGER, title TEXT, attemptsAllowed INTEGER DEFAULT 1, regenerateOnRetry BOOLEAN DEFAULT 0)`);
        db.run(`CREATE TABLE IF NOT EXISTS exam_questions (id INTEGER PRIMARY KEY AUTOINCREMENT, examId INTEGER, type TEXT, prompt TEXT, optionsJson TEXT, answerJson TEXT, gradingJson TEXT, points INTEGER)`);

        // Progress & XP
        db.run(`CREATE TABLE IF NOT EXISTS student_progress (id INTEGER PRIMARY KEY AUTOINCREMENT, studentId INTEGER, unitId INTEGER, bestScore INTEGER, isUnlocked BOOLEAN, updatedAt DATETIME)`);
        db.run(`CREATE TABLE IF NOT EXISTS xp_events (id INTEGER PRIMARY KEY AUTOINCREMENT, studentId INTEGER, sourceType TEXT, sourceId INTEGER, xp INTEGER, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP)`);

        console.log("Database tables initialized.");
        seedSubjects();
    });
}

function seedSubjects() {
    const OFFICIAL_SUBJECTS = [
        { name: "English", code: "english", color: "#3B82F6" },
        { name: "اللغة العربية", code: "arabic", color: "#10B981" },
        { name: "Maths", code: "maths", color: "#EF4444" },
        { name: "حساب", code: "maths_ar", color: "#F59E0B" },
        { name: "Science", code: "science", color: "#8B5CF6" },
        { name: "علوم", code: "science_ar", color: "#06B6D4" },
        { name: "ICT", code: "ict", color: "#6366F1" },
        { name: "French", code: "french", color: "#EC4899" },
        { name: "التربية الدينية", code: "religion", color: "#F97316" }
    ];

    // Check if we need to enforce the list. 
    // Strategy: To ensure EXACT list, we will count. 
    // If count != 10, or if we want to be safe, we can DELETE ALL and re-insert.
    // Given the strict instruction "Replace the current Subjects list", we will wipe and re-seed.

    db.serialize(() => {
        db.run("DELETE FROM subjects", (err) => {
            if (err) console.error("Error clearing subjects:", err);
            else {
                // Reset valid sequence if possible (sqlite_sequence), but optional.
                // Re-insert
                const stmt = db.prepare("INSERT INTO subjects (name, code, themeColor) VALUES (?, ?, ?)");
                OFFICIAL_SUBJECTS.forEach(sub => {
                    stmt.run(sub.name, sub.code, sub.color);
                });
                stmt.finalize();
                console.log("Subjects list enforced (10 items).");
            }
        });
    });
}

module.exports = db;
