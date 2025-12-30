import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleEnter = () => {
        if (!user) navigate('/login');
        else if (user.role === 'owner') navigate('/owner/dashboard');
        else if (user.role === 'teacher') navigate('/teacher/dashboard');
        else if (user.role === 'student') navigate('/student/dashboard');
    };

    return (
        <div style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#111', color: '#fff' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>SmartEdu</h1>
            <button
                onClick={handleEnter}
                style={{ padding: '15px 40px', fontSize: '1.2rem', background: '#646cff', color: '#fff', border: 'none', borderRadius: '30px', cursor: 'pointer' }}
            >
                Enter Platform
            </button>
        </div>
    );
};

export default Home;
