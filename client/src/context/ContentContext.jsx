import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ContentContext = createContext();

export const useContent = () => useContext(ContentContext);

export const ContentProvider = ({ children }) => {
    const auth = useAuth() || {};
    const user = auth.user;
    const [units, setUnits] = useState([]);
    const [trackId, setTrackId] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_URL = "/api/english";

    // 1. Initial Fetch (Seed if needed, then getting Tracks & Units)
    useEffect(() => {
        if (!user) return;

        const initContent = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                const headers = { 'Authorization': `Bearer ${token}` };

                // Seed first to ensure English subject exists
                await fetch(`${API_URL}/seed`, { method: 'POST', headers });

                // Fetch Tracks
                const tracksRes = await fetch(`${API_URL}/tracks`, { headers });
                const tracks = await tracksRes.json();

                // Find 'Curriculum' track (default for now)
                const curriculumTrack = tracks.find(t => t.code === 'curriculum');
                if (curriculumTrack) {
                    setTrackId(curriculumTrack.id);
                    // Fetch Units for this track
                    fetchUnits(curriculumTrack.id);
                }
            } catch (err) {
                console.error("Content init error:", err);
            } finally {
                setLoading(false);
            }
        };

        initContent();
    }, [user]);

    const fetchUnits = async (tId) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/tracks/${tId}/units`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            // Fetch tree for each unit to get lessons (parts) - *Optimization: doing this lazily or all at once?* 
            // For now, let's just fetch the units list. Detailed tree can be fetched on demand, 
            // OR for the sidebar we need "parts" (Lessons).
            // Let's modify getting units to also include parts? 
            // API `/tracks/:id/units` returns just units.
            // We might need to fetch parts for each unit to populate the sidebar tree.
            // Let's do a quick Promise.all to hydrate units with parts for the sidebar.

            const unitsWithParts = await Promise.all(data.map(async (unit) => {
                const treeRes = await fetch(`${API_URL}/units/${unit.id}/tree`); // Public/Open endpoint? No, we might need auth if changed.
                // Checking usage: tree endpoint is open in previous turn, but `server` might have auth.
                // Actually `server/routes/english.js` line 121: `router.get('/units/:unitId/tree', ...)` is OPEN. 
                // But better to be consistent.
                const treeData = await treeRes.json();
                // Ensure lessons have 'questions' array to match legacy frontend expectations
                const lessons = (treeData.parts || []).map(p => ({ ...p, questions: [] }));
                return { ...unit, lessons };
            }));

            setUnits(unitsWithParts);
        } catch (err) { console.error("Fetch units error:", err); }
    };

    const addUnit = async (title) => {
        if (!trackId) return;
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/units`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ trackId, number: units.length + 1, title })
            });
            if (res.ok) fetchUnits(trackId);
        } catch (err) { console.error(err); }
    };

    const addLesson = async (unitId, title) => {
        try {
            const token = localStorage.getItem('token');
            const unit = units.find(u => u.id === unitId);
            const nextNum = unit ? unit.lessons.length + 1 : 1;

            const res = await fetch(`${API_URL}/parts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ unitId, number: nextNum, title })
            });
            if (res.ok) fetchUnits(trackId);
            if (res.ok) fetchUnits(trackId);
        } catch (err) { console.error(err); }
    };

    const addQuestion = (unitId, lessonId, question) => {
        setUnits(units.map(u =>
            u.id === unitId
                ? {
                    ...u,
                    lessons: u.lessons.map(l =>
                        l.id === lessonId
                            ? { ...l, questions: [...l.questions, { ...question, id: Date.now() }] }
                            : l
                    )
                }
                : u
        ));
    };

    const [exams, setExams] = useState([]);

    // Persist exams to localStorage (Mock implementation to prevent crash)
    useEffect(() => {
        const savedExams = localStorage.getItem('smartedu_exams');
        if (savedExams) {
            try {
                setExams(JSON.parse(savedExams));
            } catch (e) {
                console.error("Failed to parse exams", e);
                localStorage.removeItem('smartedu_exams');
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('smartedu_exams', JSON.stringify(exams));
    }, [exams]);

    const createExam = (exam) => {
        setExams([...exams, { ...exam, id: Date.now(), createdAt: new Date().toISOString() }]);
    };

    const deleteExam = (id) => {
        setExams(exams.filter(e => e.id !== id));
    };

    const toggleExamAttempt = (id, oneAttemptOnly) => {
        setExams(exams.map(e => e.id === id ? { ...e, settings: { ...e.settings, oneAttemptOnly } } : e));
    };

    return (
        <ContentContext.Provider value={{
            units,
            exams,
            loading,
            addUnit,
            addLesson,
            addQuestion,
            createExam,
            deleteExam,
            toggleExamAttempt
        }}>
            {children}
        </ContentContext.Provider>
    );
};
