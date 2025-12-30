import React from 'react';
import { useNavigate } from 'react-router-dom';

const subjects = [
    { id: 1, name: "English", code: "english", color: "#3B82F6", top: "10%", left: "20%" },
    { id: 2, name: "اللغة العربية", code: "arabic", color: "#10B981", top: "15%", left: "60%" },
    { id: 3, name: "Maths", code: "maths", color: "#EF4444", top: "40%", left: "15%" },
    { id: 4, name: "حساب", code: "maths_ar", color: "#F59E0B", top: "35%", left: "45%" },
    { id: 5, name: "Science", code: "science", color: "#8B5CF6", top: "45%", left: "75%" },
    { id: 6, name: "علوم", code: "science_ar", color: "#06B6D4", top: "65%", left: "25%" },
    { id: 7, name: "ICT", code: "ict", color: "#6366F1", top: "60%", left: "55%" },
    { id: 8, name: "French", code: "french", color: "#EC4899", top: "80%", left: "40%" },
    { id: 9, name: "التربية الدينية", code: "religion", color: "#F97316", top: "75%", left: "70%" },
];

const WorldMap = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            position: 'relative',
            width: '100%',
            height: '80vh',
            backgroundColor: '#0f172a',
            backgroundImage: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)',
            color: 'white',
            fontFamily: 'sans-serif'
        }}>
            <h1 style={{
                textAlign: 'center',
                paddingTop: '20px',
                fontSize: '2rem',
                textShadow: '0 0 10px rgba(255,255,255,0.3)',
                pointerEvents: 'none'
            }}>Explore Your Worlds</h1>

            {subjects.map((sub) => (
                <div
                    key={sub.id}
                    onClick={() => navigate(`/student/subject/${sub.code}`)}
                    style={{
                        position: 'absolute',
                        top: sub.top,
                        left: sub.left,
                        width: '120px',
                        height: '120px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease, filter 0.3s',
                        animation: 'float 6s ease-in-out infinite',
                        animationDelay: `${sub.id * 0.5}s`
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.filter = 'brightness(1.2)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.filter = 'brightness(1)';
                    }}
                >
                    {/* Island Visual */}
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${sub.color}, #222)`,
                        boxShadow: `0 0 20px ${sub.color}66`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '10px',
                        border: '2px solid rgba(255,255,255,0.2)'
                    }}>
                        <span style={{ fontSize: '2rem' }}>🏝️</span>
                    </div>

                    {/* Label */}
                    <div style={{
                        background: 'rgba(0,0,0,0.7)',
                        padding: '5px 10px',
                        borderRadius: '10px',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',
                        border: `1px solid ${sub.color}`
                    }}>
                        {sub.name}
                    </div>
                </div>
            ))}

            <style>
                {`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                `}
            </style>
        </div>
    );
};

export default WorldMap;
