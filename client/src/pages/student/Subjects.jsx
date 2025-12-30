import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const StudentSubjects = () => {
    // STATIC SUBJECTS LIST (LOCKED)
    const [subjects] = useState([
        { id: 1, name: "English", code: "english", themeColor: "#3B82F6" },
        { id: 2, name: "Arabic (لغة عربية)", code: "arabic", themeColor: "#10B981" },
        { id: 3, name: "Maths", code: "maths", themeColor: "#EF4444" },
        { id: 4, name: "حساب", code: "maths_ar", themeColor: "#F59E0B" },
        { id: 5, name: "Science", code: "science", themeColor: "#8B5CF6" },
        { id: 6, name: "علوم", code: "science_ar", themeColor: "#06B6D4" },
        { id: 7, name: "Social Studies", code: "studies", themeColor: "#D97706" },
        { id: 8, name: "ICT", code: "ict", themeColor: "#6366F1" },
        { id: 9, name: "Religion", code: "religion", themeColor: "#F97316" },
        { id: 10, name: "French", code: "french", themeColor: "#EC4899" }
    ]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();

    // API Fetch removed to prevent backend dependency
    useEffect(() => {
        // No-op
    }, []);

    const handleEnterWorld = (subjectId) => {
        navigate(`/student/subject/${subjectId}`);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)', // Space theme
            color: '#fff',
            fontFamily: 'sans-serif',
            padding: '40px'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '10px', textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>Explore Worlds</h1>
                    <p style={{ fontSize: '1.2rem', color: '#a0a0a0' }}>Select a subject to begin your journey, {user?.email}</p>
                </header>

                {loading ? <p style={{ textAlign: 'center' }}>Loading worlds...</p> : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '30px'
                    }}>
                        {subjects.map(subject => (
                            <div key={subject.id} style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '15px',
                                padding: '20px',
                                border: `1px solid ${subject.themeColor || '#444'}`,
                                boxShadow: `0 4px 30px rgba(0, 0, 0, 0.1), 0 0 15px ${subject.themeColor ? subject.themeColor + '40' : 'rgba(255,255,255,0.1)'}`,
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer',
                                textAlign: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                onClick={() => handleEnterWorld(subject.id)}
                            >
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: subject.themeColor || '#555',
                                    margin: '0 auto 20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2rem',
                                    color: '#fff',
                                    boxShadow: `0 0 20px ${subject.themeColor || '#555'}`
                                }}>
                                    {subject.name.charAt(0)}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{subject.name}</h3>

                                {subject.code !== 'english' && (
                                    <div style={{
                                        marginTop: '10px',
                                        fontSize: '0.9rem',
                                        color: '#aaa',
                                        fontStyle: 'italic'
                                    }}>
                                        Coming Soon
                                    </div>
                                )}

                                <button style={{
                                    background: subject.themeColor || '#007bff',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '20px',
                                    fontSize: '1rem',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                                    marginTop: '10px',
                                    opacity: subject.code !== 'english' ? 0.5 : 1
                                }}>
                                    Enter World
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentSubjects;
