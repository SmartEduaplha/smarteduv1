import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';

const questionTypes = ["MCQ", "True/False", "Short Answer", "Essay", "Rewrite", "Correct"];

const TeacherContent = () => {
    const { units, addUnit, addLesson, addQuestion } = useContent();
    const [newUnitTitle, setNewUnitTitle] = useState("");
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [newLessonTitle, setNewLessonTitle] = useState("");
    const [selectedLesson, setSelectedLesson] = useState(null);

    // Question Form State
    const [qType, setQType] = useState("MCQ");
    const [qText, setQText] = useState("");
    const [qOptions, setQOptions] = useState(["", "", "", ""]);
    const [qAnswer, setQAnswer] = useState("");

    const handleAddUnit = () => {
        if (newUnitTitle.trim()) {
            addUnit(newUnitTitle);
            setNewUnitTitle("");
        }
    };

    const handleAddLesson = () => {
        if (selectedUnit && newLessonTitle.trim()) {
            addLesson(selectedUnit.id, newLessonTitle);
            setNewLessonTitle("");
        }
    };

    const handleAddQuestion = () => {
        if (selectedLesson && qText.trim()) {
            const question = {
                type: qType,
                text: qText,
                options: qType === 'MCQ' ? qOptions : [],
                correctAnswer: qAnswer,
            };
            addQuestion(selectedUnit.id, selectedLesson.id, question);
            setQText("");
            setQOptions(["", "", "", ""]);
            setQAnswer("");
            alert("Question added to Lesson!");
        }
    };

    return (
        <div style={{ color: '#eee' }}>
            <h1>Content Management</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

                {/* Left Col: Units & Lessons */}
                <div>
                    <div style={{ background: '#333', padding: '15px', borderRadius: '8px' }}>
                        <h3>1. Units</h3>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input
                                style={{ flex: 1, padding: '8px' }}
                                value={newUnitTitle}
                                onChange={e => setNewUnitTitle(e.target.value)}
                                placeholder="New Unit Title"
                            />
                            <button onClick={handleAddUnit}>Add Unit</button>
                        </div>
                        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                            {units.map(u => (
                                <li key={u.id} style={{ marginBottom: '10px' }}>
                                    <span
                                        style={{ cursor: 'pointer', fontWeight: selectedUnit?.id === u.id ? 'bold' : 'normal', color: selectedUnit?.id === u.id ? '#646cff' : '#eee' }}
                                        onClick={() => { setSelectedUnit(u); setSelectedLesson(null); }}
                                    >
                                        {u.title}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {selectedUnit && (
                        <div style={{ background: '#333', padding: '15px', borderRadius: '8px', marginTop: '20px' }}>
                            <h3>2. Lessons in "{selectedUnit.title}"</h3>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input
                                    style={{ flex: 1, padding: '8px' }}
                                    value={newLessonTitle}
                                    onChange={e => setNewLessonTitle(e.target.value)}
                                    placeholder="New Lesson Title"
                                />
                                <button onClick={handleAddLesson}>Add Lesson</button>
                            </div>
                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                {selectedUnit.lessons.map(l => (
                                    <li key={l.id} style={{ marginBottom: '5px' }}>
                                        <span
                                            style={{ cursor: 'pointer', fontWeight: selectedLesson?.id === l.id ? 'bold' : 'normal', color: selectedLesson?.id === l.id ? '#646cff' : '#eee' }}
                                            onClick={() => setSelectedLesson(l)}
                                        >
                                            {l.title} ({l.questions.length} Qs)
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Right Col: Questions */}
                <div>
                    {selectedLesson ? (
                        <div style={{ background: '#333', padding: '15px', borderRadius: '8px' }}>
                            <h3>3. Add Question to "{selectedLesson.title}"</h3>

                            <label style={{ display: 'block', margin: '10px 0' }}>Type:</label>
                            <select value={qType} onChange={e => setQType(e.target.value)} style={{ padding: '8px', width: '100%' }}>
                                {questionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>

                            <label style={{ display: 'block', margin: '10px 0' }}>Question Text:</label>
                            <textarea
                                value={qText}
                                onChange={e => setQText(e.target.value)}
                                style={{ width: '100%', height: '80px', padding: '8px' }}
                            />

                            {qType === 'MCQ' && (
                                <div style={{ marginTop: '10px' }}>
                                    <label>Options:</label>
                                    {qOptions.map((opt, i) => (
                                        <input
                                            key={i}
                                            value={opt}
                                            onChange={e => {
                                                const newOpts = [...qOptions];
                                                newOpts[i] = e.target.value;
                                                setQOptions(newOpts);
                                            }}
                                            placeholder={`Option ${i + 1}`}
                                            style={{ display: 'block', width: '100%', marginTop: '5px', padding: '8px' }}
                                        />
                                    ))}
                                </div>
                            )}

                            <label style={{ display: 'block', margin: '10px 0' }}>Correct Answer / Model Answer:</label>
                            <input
                                value={qAnswer}
                                onChange={e => setQAnswer(e.target.value)}
                                style={{ width: '100%', padding: '8px' }}
                            />

                            <button onClick={handleAddQuestion} style={{ marginTop: '15px', width: '100%', padding: '10px', background: '#646cff', color: 'white', border: 'none' }}>
                                Save Question
                            </button>
                        </div>
                    ) : (
                        <div style={{ padding: '20px', border: '1px dashed #555', borderRadius: '8px', textAlign: 'center' }}>
                            Select a Lesson to add questions.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherContent;