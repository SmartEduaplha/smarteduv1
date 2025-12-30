import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';

const TeacherExams = () => {
    const { units, exams, createExam, deleteExam, toggleExamAttempt } = useContent();
    const [view, setView] = useState('list'); // list | create

    // Create Form State
    const [examTitle, setExamTitle] = useState("");
    const [description, setDescription] = useState("");
    const [timeLimit, setTimeLimit] = useState("");
    const [passingScore, setPassingScore] = useState(50);
    const [selectedQuestions, setSelectedQuestions] = useState([]); // Array of question IDs
    const [settings, setSettings] = useState({ oneAttemptOnly: true, autoSubmit: true });

    // UI State
    const [showSettings, setShowSettings] = useState(false);

    // Helper to calculate total Qs available
    const getAllQuestions = () => {
        let all = [];
        units.forEach(u => {
            u.lessons.forEach(l => {
                l.questions.forEach(q => {
                    all.push({ ...q, unitTitle: u.title, lessonTitle: l.title, lessonId: l.id });
                });
            });
        });
        return all;
    };
    const availableQuestions = getAllQuestions();

    const handleCreate = () => {
        if (!examTitle.trim() || selectedQuestions.length === 0) {
            alert("Please enter a title and select at least one question.");
            return;
        }

        const finalQuestions = availableQuestions.filter(q => selectedQuestions.includes(q.id));
        createExam({
            title: examTitle,
            description,
            timeLimit,
            passingScore,
            questions: finalQuestions,
            settings
        });

        // Reset
        setExamTitle("");
        setDescription("");
        setTimeLimit("");
        setPassingScore(50);
        setSelectedQuestions([]);
        setView('list');
    };

    const toggleQuestionSelection = (id) => {
        if (selectedQuestions.includes(id)) {
            setSelectedQuestions(selectedQuestions.filter(qId => qId !== id));
        } else {
            setSelectedQuestions([...selectedQuestions, id]);
        }
    };

    return (
        <div style={{ color: '#eee' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Exams Management</h1>
                {view === 'list' && <button onClick={() => setView('create')}>+ Create New Exam</button>}
                {view === 'create' && <button onClick={() => setView('list')} style={{ background: '#555' }}>Cancel</button>}
            </div>

            {view === 'list' ? (
                <div>
                    {exams.length === 0 ? <p>No exams created yet.</p> : (
                        <div style={{ display: 'grid', gap: '15px' }}>
                            {exams.map(exam => (
                                <div key={exam.id} style={{ background: '#333', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h3 style={{ marginBottom: '5px' }}>{exam.title}</h3>
                                        {exam.description && <p style={{ margin: '0 0 5px 0', fontSize: '0.85rem', color: '#ccc' }}>{exam.description}</p>}
                                        <p style={{ fontSize: '0.9rem', color: '#aaa' }}>
                                            Questions: {exam.questions.length} |
                                            One Attempt: {exam.settings.oneAttemptOnly ? 'Yes' : 'No'} |
                                            Time: {exam.timeLimit ? exam.timeLimit + 'm' : 'Unlimited'}
                                        </p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                                        <button onClick={() => toggleExamAttempt(exam.id, !exam.settings.oneAttemptOnly)} style={{ fontSize: '0.8rem', padding: '5px' }}>
                                            Toggle Attempts
                                        </button>
                                        <button onClick={() => deleteExam(exam.id)} style={{ background: '#d33', fontSize: '0.8rem', padding: '5px' }}>Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div style={{ background: '#222', padding: '20px', borderRadius: '8px' }}>
                    <h3>Create New Exam</h3>

                    <div style={{ marginBottom: '20px' }}>
                        <label>Exam Title:</label>
                        <input
                            value={examTitle}
                            onChange={e => setExamTitle(e.target.value)}
                            style={{ display: 'block', width: '100%', padding: '10px', marginTop: '5px' }}
                            placeholder="e.g. Midterm Exam"
                        />
                    </div>

                    {/* Collapsible Settings */}
                    <div style={{ marginBottom: '20px', border: '1px solid #444', borderRadius: '5px' }}>
                        <div
                            style={{ padding: '10px', background: '#333', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                            onClick={() => setShowSettings(!showSettings)}
                        >
                            <span>Exam Settings (Description, Time, Score)</span>
                            <span>{showSettings ? '▲' : '▼'}</span>
                        </div>
                        {showSettings && (
                            <div style={{ padding: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '10px' }}>
                                    Description:
                                    <textarea
                                        value={description}
                                        onChange={e => setDescription(e.target.value)}
                                        style={{ width: '100%', height: '60px', marginTop: '5px', padding: '5px', background: '#222', color: '#eee', border: '1px solid #555' }}
                                    />
                                </label>
                                <div style={{ display: 'flex', gap: '20px' }}>
                                    <label style={{ flex: 1 }}>
                                        Time Limit (mins):
                                        <input
                                            type="number"
                                            value={timeLimit}
                                            onChange={e => setTimeLimit(e.target.value)}
                                            style={{ width: '100%', marginTop: '5px', padding: '5px', background: '#222', color: '#eee', border: '1px solid #555' }}
                                        />
                                    </label>
                                    <label style={{ flex: 1 }}>
                                        Passing Score (%):
                                        <input
                                            type="number"
                                            value={passingScore}
                                            onChange={e => setPassingScore(e.target.value)}
                                            style={{ width: '100%', marginTop: '5px', padding: '5px', background: '#222', color: '#eee', border: '1px solid #555' }}
                                        />
                                    </label>
                                </div>
                                <div style={{ marginTop: '15px' }}>
                                    <label style={{ marginRight: '20px' }}>
                                        <input
                                            type="checkbox"
                                            checked={settings.oneAttemptOnly}
                                            onChange={e => setSettings({ ...settings, oneAttemptOnly: e.target.checked })}
                                        /> One Attempt Only
                                    </label>
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={settings.autoSubmit}
                                            onChange={e => setSettings({ ...settings, autoSubmit: e.target.checked })}
                                        /> Auto-Submit on Finish
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>

                    <h4>Select Questions:</h4>
                    <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #444', padding: '10px', borderRadius: '5px' }}>
                        {availableQuestions.length === 0 ? <p>No questions available. Add them in Content first.</p> : (
                            availableQuestions.map((q, idx) => (
                                <div key={q.id} style={{ padding: '8px', borderBottom: '1px solid #333', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                    <input
                                        type="checkbox"
                                        checked={selectedQuestions.includes(q.id)}
                                        onChange={() => toggleQuestionSelection(q.id)}
                                        style={{ marginTop: '5px' }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ fontWeight: 'bold', color: '#646cff' }}>[{q.type}] Question #{idx + 1}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#888' }}>{q.unitTitle} &gt; {q.lessonTitle}</span>
                                        </div>
                                        <div style={{ marginTop: '5px' }}>{q.text}</div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div style={{ marginTop: '10px', textAlign: 'right', color: '#aaa', fontSize: '0.9rem' }}>
                        Selected: {selectedQuestions.length} questions
                    </div>

                    <button onClick={handleCreate} style={{ marginTop: '20px', width: '100%', padding: '12px', background: '#28a745', color: 'white', fontSize: '1rem', border: 'none', cursor: 'pointer' }}>
                        Publish Exam
                    </button>
                </div>
            )}
        </div>
    );
};

export default TeacherExams;