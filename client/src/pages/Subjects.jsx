import React from 'react';
import { Link } from 'react-router-dom';

const subjectsList = [
    { id: 1, name: "English", code: "english", available: true },
    { id: 2, name: "اللغة العربية", code: "arabic", available: false },
    { id: 3, name: "Maths", code: "maths", available: false },
    { id: 4, name: "حساب", code: "maths_ar", available: false },
    { id: 5, name: "Science", code: "science", available: false },
    { id: 6, name: "علوم", code: "science_ar", available: false },
    { id: 7, name: "Social Studies", code: "studies", available: false },
    { id: 8, name: "ICT", code: "ict", available: false },
    { id: 9, name: "التربية الدينية", code: "religion", available: false },
    { id: 10, name: "French", code: "french", available: false }
];

const Subjects = () => {
    return (
        <div style={{ color: '#eee', padding: '20px' }}>
            <h1>Subjects</h1>
            <p style={{ marginBottom: '30px', color: '#aaa' }}>Select a subject to start learning.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {subjectsList.map(sub => (
                    <Link
                        to={`/subjects/${sub.code}`}
                        key={sub.id}
                        style={{
                            background: '#242424',
                            padding: '30px',
                            borderRadius: '10px',
                            textDecoration: 'none',
                            color: sub.available ? '#fff' : '#666',
                            border: sub.available ? '1px solid #646cff' : '1px solid #333',
                            textAlign: 'center',
                            cursor: sub.available ? 'pointer' : 'default',
                            transition: 'transform 0.2s',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{sub.name}</h3>
                        {!sub.available && <div style={{ fontSize: '0.8rem', marginTop: '10px', fontStyle: 'italic' }}>Coming Soon</div>}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Subjects;
