import React from 'react';
import { useContent } from '../../context/ContentContext';

const Dashboard = () => {
    const { units, exams } = useContent();

    // Calculate total questions
    const totalQuestions = units.reduce((acc, u) => acc + u.lessons.reduce((lAcc, l) => lAcc + l.questions.length, 0), 0);

    return (
        <div style={{ color: '#eee' }}>
            <h1>Teacher Dashboard</h1>
            <p>Welcome back. Here is an overview of your English content.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '30px' }}>
                <div style={{ background: '#333', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #646cff' }}>
                    <h3 style={{ margin: 0, fontSize: '2rem' }}>{units.length}</h3>
                    <p style={{ margin: 0, color: '#aaa' }}>Active Units</p>
                </div>
                <div style={{ background: '#333', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #28a745' }}>
                    <h3 style={{ margin: 0, fontSize: '2rem' }}>{exams.length}</h3>
                    <p style={{ margin: 0, color: '#aaa' }}>Created Exams</p>
                </div>
                <div style={{ background: '#333', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #ffc107' }}>
                    <h3 style={{ margin: 0, fontSize: '2rem' }}>{totalQuestions}</h3>
                    <p style={{ margin: 0, color: '#aaa' }}>Total Questions</p>
                </div>
                <div style={{ background: '#333', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #dc3545' }}>
                    <h3 style={{ margin: 0, fontSize: '2rem' }}>4</h3>
                    <p style={{ margin: 0, color: '#aaa' }}>Students (Mock)</p>
                </div>
            </div>

            <div style={{ marginTop: '40px', background: '#222', padding: '20px', borderRadius: '8px' }}>
                <h3>Quick Actions</h3>
                <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                    <button style={{ padding: '10px 20px', background: '#646cff', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' }}>+ Add Unit</button>
                    <button style={{ padding: '10px 20px', background: '#28a745', border: 'none', color: 'white', borderRadius: '5px', cursor: 'pointer' }}>+ Create Exam</button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
