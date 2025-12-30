import React, { useState } from 'react';
import { Outlet, NavLink, useParams, useLocation } from 'react-router-dom';
import { useContent } from '../../../context/ContentContext';

const ContentLayout = () => {
    const { units, loading, addUnit, addLesson } = useContent();
    const [addingUnit, setAddingUnit] = useState(false);
    const [newUnitTitle, setNewUnitTitle] = useState("");
    const [addingLessonFor, setAddingLessonFor] = useState(null); // unitId
    const [newLessonTitle, setNewLessonTitle] = useState("");

    const styles = {
        container: { display: 'flex', height: 'calc(100vh - 80px)', color: '#eee' }, // Adjust for potential header overlap
        sidebar: { width: '300px', backgroundColor: '#2a2a2a', borderRight: '1px solid #444', overflowY: 'auto', padding: '15px' },
        main: { flex: 1, padding: '20px', overflowY: 'auto' },
        treeItem: { marginBottom: '10px' },
        unitTitle: { fontWeight: 'bold', cursor: 'pointer', padding: '5px', display: 'block', textDecoration: 'none', color: '#ccc' },
        unitActive: { color: '#646cff' },
        lessonList: { paddingLeft: '20px', marginTop: '5px', borderLeft: '1px solid #444' },
        lessonItem: { padding: '3px 0', fontSize: '0.9rem' },
        lessonLink: { textDecoration: 'none', color: '#888', display: 'block' },
        lessonActive: { color: '#28a745' },
        input: { background: '#333', border: '1px solid #555', color: '#eee', padding: '5px', width: '100%', marginBottom: '5px' },
        btn: { fontSize: '0.8rem', padding: '2px 5px', cursor: 'pointer', marginLeft: '5px' }
    };

    const handleAddUnit = async () => {
        if (newUnitTitle.trim()) {
            await addUnit(newUnitTitle);
            setNewUnitTitle("");
            setAddingUnit(false);
        }
    };

    const handleAddLesson = async (unitId) => {
        if (newLessonTitle.trim()) {
            await addLesson(unitId, newLessonTitle);
            setNewLessonTitle("");
            setAddingLessonFor(null);
        }
    };

    if (loading) return <div>Loading content tree...</div>;

    return (
        <div style={styles.container}>
            <aside style={styles.sidebar}>
                <h3 style={{ borderBottom: '1px solid #444', paddingBottom: '10px' }}>English</h3>

                {/* Units Tree */}
                <div>
                    {units.map(unit => (
                        <div key={unit.id} style={styles.treeItem}>
                            <NavLink
                                to={`/teacher/content/unit/${unit.id}`}
                                style={({ isActive }) => ({ ...styles.unitTitle, ...(isActive ? styles.unitActive : {}) })}
                            >
                                {unit.number}. {unit.title}
                            </NavLink>

                            <div style={styles.lessonList}>
                                {unit.lessons.map(lesson => (
                                    <div key={lesson.id} style={styles.lessonItem}>
                                        <NavLink
                                            to={`/teacher/content/lesson/${lesson.id}`}
                                            style={({ isActive }) => ({ ...styles.lessonLink, ...(isActive ? styles.lessonActive : {}) })}
                                        >
                                            {lesson.number}. {lesson.title}
                                        </NavLink>
                                    </div>
                                ))}

                                {/* Add Lesson UI */}
                                {addingLessonFor === unit.id ? (
                                    <div style={{ marginTop: '5px' }}>
                                        <input
                                            style={styles.input}
                                            value={newLessonTitle}
                                            onChange={e => setNewLessonTitle(e.target.value)}
                                            placeholder="Lesson Title"
                                        />
                                        <button onClick={() => handleAddLesson(unit.id)} style={styles.btn}>Save</button>
                                        <button onClick={() => setAddingLessonFor(null)} style={styles.btn}>Cancel</button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setAddingLessonFor(unit.id)}
                                        style={{ background: 'none', border: 'none', color: '#666', fontSize: '0.8rem', cursor: 'pointer', marginTop: '5px' }}
                                    >
                                        + Add Lesson
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Add Unit UI */}
                <div style={{ marginTop: '20px', borderTop: '1px solid #444', paddingTop: '10px' }}>
                    {addingUnit ? (
                        <div>
                            <input
                                style={styles.input}
                                value={newUnitTitle}
                                onChange={e => setNewUnitTitle(e.target.value)}
                                placeholder="Unit Title"
                            />
                            <button onClick={handleAddUnit} style={styles.btn}>Save</button>
                            <button onClick={() => setAddingUnit(false)} style={styles.btn}>Cancel</button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setAddingUnit(true)}
                            style={{ width: '100%', padding: '5px', background: '#333', color: '#ccc', border: '1px dashed #555', cursor: 'pointer' }}
                        >
                            + Add Unit
                        </button>
                    )}
                </div>
            </aside>

            <main style={styles.main}>
                <Outlet />
            </main>
        </div>
    );
};

export default ContentLayout;
