import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const NavigationHeader = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Generate Breadcrumbs
    const pathnames = location.pathname.split('/').filter(x => x);

    // Don't show header on login/register
    if (pathnames.length === 0 || ['login', 'register'].includes(pathnames[0])) return null;

    return (
        <div style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #333', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button
                onClick={() => navigate(-1)}
                style={{ background: 'none', border: 'none', color: '#666', fontSize: '1.2rem', cursor: 'pointer', padding: '0 5px' }}
                title="Go Back"
            >
                ←
            </button>
            <div style={{ display: 'flex', gap: '5px', fontSize: '0.9rem', color: '#888' }}>
                <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;
                    return (
                        <span key={name} style={{ display: 'flex', gap: '5px' }}>
                            <span>&gt;</span>
                            <span
                                style={{
                                    textTransform: 'capitalize',
                                    color: isLast ? '#fff' : '#888',
                                    cursor: isLast ? 'default' : 'pointer',
                                    fontWeight: isLast ? 'bold' : 'normal'
                                }}
                                onClick={() => !isLast && navigate(routeTo)}
                            >
                                {name}
                            </span>
                        </span>
                    );
                })}
            </div>
        </div>
    );
};

export default NavigationHeader;
