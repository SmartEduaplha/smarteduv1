import React from 'react';

const mockStudents = [
    { id: 101, name: "Alice Johnson", email: "alice@test.com", exam: "Midterm Exam", score: "85/100", status: "Completed", attempts: 1 },
    { id: 102, name: "Bob Smith", email: "bob@test.com", exam: "Midterm Exam", score: "Pending", status: "In Progress", attempts: 1 },
    { id: 103, name: "Charlie Brown", email: "charlie@test.com", exam: "Unit 1 Quiz", score: "92/100", status: "Completed", attempts: 1 },
    { id: 104, name: "Diana Prince", email: "diana@test.com", exam: "-", score: "-", status: "Not Started", attempts: 0 },
];

const TeacherStudents = () => {
    return (
        <div style={{ color: '#eee' }}>
            <h1>Student Performance</h1>
            <p>View student progress and exam results.</p>

            <div style={{ marginTop: '20px', background: '#333', borderRadius: '8px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#eee' }}>
                    <thead>
                        <tr style={{ background: '#444', textAlign: 'left' }}>
                            <th style={{ padding: '12px' }}>Name</th>
                            <th style={{ padding: '12px' }}>Email</th>
                            <th style={{ padding: '12px' }}>Exam</th>
                            <th style={{ padding: '12px' }}>Status</th>
                            <th style={{ padding: '12px' }}>Score</th>
                            <th style={{ padding: '12px' }}>Attempts</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockStudents.map(s => (
                            <tr key={s.id} style={{ borderBottom: '1px solid #444' }}>
                                <td style={{ padding: '12px' }}>{s.name}</td>
                                <td style={{ padding: '12px', color: '#aaa' }}>{s.email}</td>
                                <td style={{ padding: '12px' }}>{s.exam}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        background: s.status === 'Completed' ? '#28a745' : s.status === 'In Progress' ? '#ffc107' : '#6c757d',
                                        color: s.status === 'In Progress' ? '#333' : 'white',
                                        fontSize: '0.85rem'
                                    }}>
                                        {s.status}
                                    </span>
                                </td>
                                <td style={{ padding: '12px' }}>{s.score}</td>
                                <td style={{ padding: '12px' }}>{s.attempts}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TeacherStudents;
