import React, { useState, useEffect } from 'react';

const Teachers = () => {
    const [pendingTeachers, setPendingTeachers] = useState([]);

    // Logic migrated from old Dashboards.jsx
    const fetchPending = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/owner/teachers', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setPendingTeachers(data);
            }
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchPending(); }, []);

    const handleAction = async (id, action) => {
        try {
            const token = localStorage.getItem('token');
            let url = `/api/owner/teachers/${id}`;
            let method = 'DELETE'; // Default for reject

            if (action === 'approve') {
                url = `/api/owner/teachers/${id}/approve`;
                method = 'PUT';
            }

            const response = await fetch(url, {
                method: method,
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) fetchPending();
        } catch (err) { console.error(err); }
    };

    return (
        <div>
            <h1>Teachers Management</h1>
            <h3>Pending Approvals</h3>
            {pendingTeachers.length === 0 ? <p>No pending approvals.</p> : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {pendingTeachers.map(t => (
                        <li key={t.id} style={{ background: '#333', padding: '10px', marginBottom: '10px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{t.email} (Joined: {new Date(t.createdAt).toLocaleDateString()})</span>
                            <div>
                                <button onClick={() => handleAction(t.id, 'approve')} style={{ marginRight: '10px', background: '#28a745', border: 'none', color: 'white', padding: '5px 10px', borderRadius: '3px' }}>Approve</button>
                                <button onClick={() => handleAction(t.id, 'reject')} style={{ background: '#dc3545', border: 'none', color: 'white', padding: '5px 10px', borderRadius: '3px' }}>Reject</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Teachers;
