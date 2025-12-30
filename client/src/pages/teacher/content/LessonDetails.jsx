import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useContent } from '../../../context/ContentContext';

const questionTypes = ["MCQ", "True/False", "Short Answer", "Essay", "Rewrite", "Correct"];

const LessonDetails = () => {
    const { lessonId } = useParams();
    const { units, addQuestion } = useContent();

    // Find lesson in units tree
    let lesson = null;
    let parentUnit = null;

    for (const u of units) {
        const found = u.lessons.find(l => l.id === parseInt(lessonId));
        if (found) {
            lesson = found;
            parentUnit = u;
            break;
        }
    }

    // Question Form State
    const [qType, setQType] = useState("MCQ");
    const [qText, setQText] = useState("");
    const [qOptions, setQOptions] = useState(["", "", "", ""]);
    const [qAnswer, setQAnswer] = useState("");

    const handleAddQuestion = () => {
        if (lesson && qText.trim()) {
            const question = {
                type: qType,
                text: qText,
                options: qType === 'MCQ' ? qOptions : [],
                correctAnswer: qAnswer,
            };
            addQuestion(parentUnit.id, lesson.id, question);
            setQText("");
            setQOptions(["", "", "", ""]);
            setQAnswer("");
            alert("Question added to Lesson!");
        }
    };

    if (!lesson) return <div>Lesson not found.</div>;

    return (
        <div style={{ color: '#eee' }}>
            <h2>Lesson {lesson.number}: {lesson.title}</h2>
            <p style={{ color: '#aaa', marginBottom: '20px' }}>Parent Unit: {parentUnit?.title} | Questions: {lesson.questions.length}</p>

            <hr style={{ borderColor: '#444', marginBottom: '20px' }} />

            <div style={{ background: '#333', padding: '20px', borderRadius: '8px' }}>
                <h3>Add Question</h3>

                <label style={{ display: 'block', margin: '10px 0' }}>Type:</label>
                <select value={qType} onChange={e => setQType(e.target.value)} style={{ padding: '8px', width: '100%', background: '#222', color: '#fff', border: '1px solid #555' }}>
                    {questionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                <label style={{ display: 'block', margin: '10px 0' }}>Question Text:</label>
                <textarea
                    value={qText}
                    onChange={e => setQText(e.target.value)}
                    style={{ width: '100%', height: '80px', padding: '8px', background: '#222', color: '#fff', border: '1px solid #555' }}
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
                                style={{ display: 'block', width: '100%', marginTop: '5px', padding: '8px', background: '#222', color: '#fff', border: '1px solid #555' }}
                            />
                        ))}
                    </div>
                )}

                <label style={{ display: 'block', margin: '10px 0' }}>Correct Answer / Model Answer:</label>
                <input
                    value={qAnswer}
                    onChange={e => setQAnswer(e.target.value)}
                    style={{ width: '100%', padding: '8px', background: '#222', color: '#fff', border: '1px solid #555' }}
                />

                <button onClick={handleAddQuestion} style={{ marginTop: '15px', width: '100%', padding: '10px', background: '#646cff', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Save Question
                </button>
            </div>

            <div style={{ marginTop: '30px' }}>
                <h3>Existing Questions</h3>
                {lesson.questions.length === 0 ? <p style={{ color: '#777' }}>No questions added yet.</p> : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {lesson.questions.map((q, idx) => (
                            <div key={q.id || idx} style={{ background: '#2a2a2a', padding: '10px', borderRadius: '5px', borderLeft: '3px solid #646cff' }}>
                                <strong>{idx + 1}. [{q.type}]</strong> {q.text}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LessonDetails;
