const fetch = require('node-fetch');

const baseUrl = 'http://localhost:5001/api';
let ownerToken = "";
let pendingTeacherId = "";

async function verifyApprovalSystem() {
    console.log("--- Starting Teacher Approval Verification ---");

    const teacherEmail = `teacher_pen_${Date.now()}@test.com`;
    console.log(`\n1. Registering new Teacher: ${teacherEmail}`);
    try {
        const res = await fetch(`${baseUrl}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: teacherEmail, password: 'password', role: 'teacher' })
        });
        const text = await res.text();
        try {
            const data = JSON.parse(text);
            console.log("Register Response:", data);
            if (data.status === 'pending') {
                console.log("SUCCESS: Teacher registered as PENDING.");
            } else {
                console.error("FAILURE: Teacher should be pending. Status:", data.status);
                return;
            }
        } catch (e) {
            console.error("Failed to parse Register response:", text);
            return;
        }
    } catch (e) { console.error("Error registering teacher", e); return; }

    console.log(`\n2. Logging in as Owner (user1@example.com)`);
    try {
        const res = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'user1@example.com', password: 'password123' })
        });
        const text = await res.text();
        try {
            const data = JSON.parse(text);
            if (data.token) {
                ownerToken = data.token;
                console.log("SUCCESS: Owner logged in.");
            } else {
                console.log("LOGIN FAILED: ", data);
                return;
            }
        } catch (e) {
            console.error("Login parse error:", text);
            return;
        }
    } catch (e) { console.error("Error logging in owner", e); return; }

    console.log(`\n3. Fetching Pending Teachers`);
    try {
        const res = await fetch(`${baseUrl}/admin/pending-teachers`, {
            headers: { 'Authorization': `Bearer ${ownerToken}` }
        });
        const text = await res.text();
        if (res.status !== 200) {
            console.error(`FAILURE: Status ${res.status}. Body: ${text}`);
            return;
        }
        try {
            const list = JSON.parse(text);
            console.log(`Found ${list.length} pending teachers.`);
            const myTeacher = list.find(t => t.email === teacherEmail);
            if (myTeacher) {
                console.log("SUCCESS: Created teacher found in pending list.");
                pendingTeacherId = myTeacher.id;
            } else {
                console.error("FAILURE: Created teacher NOT found in pending list.");
                return;
            }
        } catch (e) {
            console.error("List parse error:", text);
            return;
        }
    } catch (e) { console.error("Error fetching list", e); return; }

    console.log(`\n4. Approving Teacher ID: ${pendingTeacherId}`);
    try {
        const res = await fetch(`${baseUrl}/admin/teachers/${pendingTeacherId}/approve`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${ownerToken}` }
        });
        const text = await res.text();
        console.log("Approve Response:", text);
        if (res.ok) {
            console.log("SUCCESS: Approve execute.");
        } else {
            console.error("FAILURE: Approve failed.");
        }
    } catch (e) { console.error("Error approving", e); }

    console.log(`\n5. Verifying Teacher Status via Login`);
    try {
        const res = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: teacherEmail, password: 'password' })
        });
        const data = await res.json();
        if (data.user.status === 'approved') {
            console.log("SUCCESS: Teacher is now APPROVED.");
        } else {
            console.error("FAILURE: Teacher status is still " + data.user.status);
        }
    } catch (e) { console.error("Error verifying final status", e); }

    console.log("\n--- Verification Complete ---");
}

verifyApprovalSystem();
