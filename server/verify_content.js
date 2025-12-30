const fetch = require('node-fetch');

const baseUrl = 'http://localhost:5002/api';
const englishUrl = `${baseUrl}/english`;

async function verifyContent() {
    console.log("--- Starting English Content Verification ---");

    // 1. Login as Owner to get Token
    console.log("\n1. Login as Owner");
    let token = "";
    try {
        const res = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'user1@example.com', password: 'password123' })
        });
        const data = await res.json();
        if (data.token) {
            token = data.token;
            console.log("SUCCESS: Owner Token acquired.");
        } else {
            console.error("FAILURE: Owner login failed.");
            return;
        }
    } catch (e) { console.error("Error login:", e); return; }

    const authHeaders = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };

    // 2. Seed
    console.log("\n2. Seeding English Subject");
    try {
        const res = await fetch(`${englishUrl}/seed`, { method: 'POST', headers: authHeaders });
        const data = await res.json();
        console.log("Seed Response:", data);
    } catch (e) { console.error("Error seed:", e); }

    // 3. Get Tracks
    let trackId = 0;
    console.log("\n3. Fetching Tracks");
    try {
        const res = await fetch(`${englishUrl}/tracks`);
        const tracks = await res.json();
        console.log(`Found ${tracks.length} tracks.`);
        if (tracks.length > 0) trackId = tracks[0].id;
    } catch (e) { console.error("Error tracks:", e); }

    // 4. Create Unit
    console.log(`\n4. Creating Unit in Track ${trackId}`);
    try {
        await fetch(`${englishUrl}/units`, {
            method: 'POST', headers: authHeaders,
            body: JSON.stringify({ trackId, number: 1, title: 'Unit 1: Hello World' })
        });
        const unitsRes = await fetch(`${englishUrl}/tracks/${trackId}/units`);
        const units = await unitsRes.json();
        const unit = units[units.length - 1];
        console.log(`Created Unit ID: ${unit.id}`);

        // 5. Create Part -> Section -> Skill
        console.log("\n5. Creating Part/Section/Skill");
        await fetch(`${englishUrl}/parts`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ unitId: unit.id, number: 1, title: 'Part 1' }) });

        // We need to fetch tree to get Part ID, but simplified: assume ID 1 if fresh DB or fetch tree now.
        // Let's create Section blindly assuming we find the part via tree later? No, let's fetch tree to be safe.
        // Actually, for verification script, let's just create logical structure sequentially.
        // But we need IDs.

        // Let's just fetch tree now to find the Part ID.
        const treeRes = await fetch(`${englishUrl}/units/${unit.id}/tree`);
        const treeData = await treeRes.json();
        const partId = treeData.parts[0].id;
        console.log(`Part ID: ${partId}`);

        // Create Section
        await fetch(`${englishUrl}/sections`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ partId, type: 'skills', title: 'My Skills', orderIndex: 1 }) });

        // Fetch tree again for Section ID
        const treeRes2 = await fetch(`${englishUrl}/units/${unit.id}/tree`);
        const treeData2 = await treeRes2.json();
        const sectionId = treeData2.parts[0].sections[0].id;
        console.log(`Section ID: ${sectionId}`);

        // Create Skill, Resource, Exam
        await fetch(`${englishUrl}/skill-items`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ sectionId, type: 'reading', title: 'Read this', orderIndex: 1 }) });
        await fetch(`${englishUrl}/resources`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ ownerType: 'section', ownerId: sectionId, type: 'pdf', title: 'Guide', url: 'http://test.com/guide.pdf' }) });
        await fetch(`${englishUrl}/exams`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ ownerType: 'section', ownerId: sectionId, title: 'Quiz 1' }) });

        // 6. Verify Full Tree
        console.log("\n6. Verifying Full Tree Structure");
        const finalTreeRes = await fetch(`${englishUrl}/units/${unit.id}/tree`);
        const finalTree = await finalTreeRes.json();

        console.log("Tree Root:", finalTree.title);
        console.log("Parts:", finalTree.parts.length);
        console.log("Sections in Part 1:", finalTree.parts[0].sections.length);
        console.log("Resources in Section 1:", finalTree.parts[0].sections[0].resources.length);
        console.log("Exams in Section 1:", finalTree.parts[0].sections[0].exams.length);

        if (finalTree.parts[0].sections[0].resources[0].type === 'pdf') {
            console.log("SUCCESS: Resource PDF found.");
        }
        if (finalTree.parts[0].sections[0].exams[0].title === 'Quiz 1') {
            console.log("SUCCESS: Exam found.");
        }

    } catch (e) { console.error("Error content creation:", e); }

    console.log("\n--- Verification Complete ---");
}

verifyContent();
