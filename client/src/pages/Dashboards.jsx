import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DashboardLayout = ({ title, children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <h2>SmartEdu - {title}</h2>
                <div>
                    <span>Welcome, {user?.email} ({user?.role}) </span>
                    <button onClick={handleLogout} style={{ marginLeft: '10px' }}>Logout</button>
                </div>
            </header>
            <main style={{ marginTop: '20px' }}>
                {children}
            </main>
        </div>
    );
};

export const OwnerDashboard = () => {
    const [pendingTeachers, setPendingTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchPending = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/pending-teachers', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setPendingTeachers(data);
            } else {
                setError('Failed to fetch pending teachers');
            }
        } catch (err) {
            setError('Server error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    const handleAction = async (id, action) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/teachers/${id}/${action}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                alert(`Teacher ${action}d successfully`);
                fetchPending(); // Refresh list
            } else {
                alert(`Failed to ${action} teacher`);
            }
        } catch (err) {
            alert('Action failed');
        }
    };

    return (
        <DashboardLayout title="Owner Dashboard">
            <h3>Pending Teacher Approvals</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {loading ? <p>Loading...</p> : (
                pendingTeachers.length === 0 ? <p>No pending teachers.</p> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Joined At</th>
                                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingTeachers.map(teacher => (
                                <tr key={teacher.id}>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{teacher.id}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{teacher.email}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{new Date(teacher.created_at).toLocaleString()}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                                        <button
                                            onClick={() => handleAction(teacher.id, 'approve')}
                                            style={{ marginRight: '5px', background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleAction(teacher.id, 'reject')}
                                            style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                                        >
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )
            )}

            <hr style={{ margin: '30px 0' }} />
            <h3>System Status</h3>
            <p>You have full control over the platform.</p>
        </DashboardLayout>
    );
};

export const TeacherDashboard = () => (
    <DashboardLayout title="Teacher Dashboard">
        <h3>Classrooms & Content</h3>
        <p>You are an approved teacher. You can now manage your classes.</p>
    </DashboardLayout>
);

export const TeacherPending = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
            <h2>Account Pending Approval</h2>
            <p>Your teacher account is currently <strong>pending approval</strong> by the Owner.</p>
            <p>You cannot access the dashboard until approved.</p>
            <p>Please check back later.</p>
            <button onClick={handleLogout} style={{ padding: '10px 20px', cursor: 'pointer' }}>Logout</button>
        </div>
    );
};

export const StudentDashboard = () => (
    <DashboardLayout title="Student Dashboard">
        <h3>My Learning</h3>
        <p>Welcome to your student portal.</p>
    </DashboardLayout>
);
