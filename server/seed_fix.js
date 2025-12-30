const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'smartedu.db');
const db = new sqlite3.Database(dbPath);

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

db.serialize(() => {
    console.log("Starting DB Fix...");

    // 1. Delete all existing subjects
    db.run("DELETE FROM subjects", (err) => {
        if (err) {
            console.error("Error clearing subjects:", err);
            process.exit(1);
        }
        console.log("Cleared existing subjects.");

        // 2. Insert strict list
        const stmt = db.prepare("INSERT INTO subjects (name, code, themeColor) VALUES (?, ?, ?)");

        OFFICIAL_SUBJECTS.forEach((sub, index) => {
            stmt.run(sub.name, sub.code, sub.color, (err) => {
                if (err) console.error(`Error inserting ${sub.name}:`, err);
            });
        });

        stmt.finalize(() => {
            console.log("Inserted 9 strict subjects.");
            db.close(() => {
                console.log("DB Connection closed. Fix Complete.");
            });
        });
    });
});
