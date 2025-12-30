import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SharedSubject = () => {
    const { subjectId } = useParams();
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    const [themeColor, setThemeColor] = useState('#444');

    // Simulate fetching subject details (or pass via state)
    // For now just dynamic placeholder

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            <aside style={{ width: '250px', background: '#111', color: '#fff', borderRight: '1px solid #333', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ color: themeColor }}>World {subjectId}</h2>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px', flex: 1 }}>
                    <div style={{ padding: '10px', cursor: 'pointer', background: '#222', borderRadius: '5px' }}>Dashboard</div>
                    <div style={{ padding: '10px', cursor: 'pointer' }}>Content</div>
                    <div style={{ padding: '10px', cursor: 'pointer' }}>Exams</div>
                    <div style={{ padding: '10px', cursor: 'pointer' }}>Progress</div>
                    <div style={{ padding: '10px', cursor: 'pointer' }}>Settings</div>
                </nav>
                <div style={{ marginTop: 'auto', borderTop: '1px solid #333', paddingTop: '20px' }}>
                    <button onClick={handleLogout} style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none', cursor: 'pointer' }}>Logout</button>
                </div>
            </aside>
            <main style={{ flex: 1, padding: '40px', background: '#1a1a1a', color: '#fff' }}>
                <button onClick={() => navigate('/student/subjects')} style={{
                    background: 'none', border: 'none', color: '#aaa', fontSize: '1.2rem', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '5px'
                }}>
                    ← Back to Worlds
                </button>
                <h1>Welcome to Subject World: {subjectId}</h1>
                <p>This is the unified structure for all subjects.</p>
            </main>
        </div>
    );
};

export default SharedSubject;
