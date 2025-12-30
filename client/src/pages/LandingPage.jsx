import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1a1a1a',
            color: '#ffffff',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>
                SmartEdu: Learn & Play
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', textAlign: 'center', maxWidth: '600px' }}>
                Experience the future of education with our interactive platform.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                    onClick={() => navigate('/login')}
                    style={{
                        padding: '12px 24px',
                        fontSize: '1rem',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Login
                </button>
                <button
                    onClick={() => navigate('/register')}
                    style={{
                        padding: '12px 24px',
                        fontSize: '1rem',
                        backgroundColor: 'transparent',
                        color: '#007bff',
                        border: '2px solid #007bff',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
