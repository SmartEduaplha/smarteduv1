import React from 'react';
import { useParams } from 'react-router-dom';

const SubjectDetails = () => {
    const { subjectName } = useParams();

    return (
        <div style={{ color: '#eee', padding: '20px', textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ textTransform: 'capitalize', fontSize: '3rem', marginBottom: '20px' }}>{subjectName}</h1>

            {subjectName === 'english' ? (
                <div>
                    <p style={{ fontSize: '1.2rem', color: '#aaa' }}>Access your English curriculum, lessons, and exams.</p>
                    <div style={{ marginTop: '30px', padding: '20px', background: '#222', display: 'inline-block', borderRadius: '10px' }}>
                        <p>Content Loaded from Teacher System.</p>
                    </div>
                </div>
            ) : (
                <p style={{ fontSize: '1.2rem', color: '#666' }}>This subject content will be available soon.</p>
            )}
        </div>
    );
};

export default SubjectDetails;
