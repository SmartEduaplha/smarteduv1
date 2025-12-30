import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import NavigationHeader from '../components/NavigationHeader';

const TeacherLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>

            {/* Sidebar */}
            <aside style={{
                width: "220px",
                background: "#111",
                color: "#fff",
                padding: "20px",
                display: "flex",
                flexDirection: "column"
            }}>
                <h3>SmartEdu</h3>

                <nav style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                    <NavLink to="/teacher/dashboard" style={({ isActive }) => ({ color: isActive ? '#646cff' : '#ccc', textDecoration: 'none' })}>Dashboard</NavLink>
                    <NavLink to="/teacher/content" style={({ isActive }) => ({ color: isActive ? '#646cff' : '#ccc', textDecoration: 'none' })}>Content</NavLink>
                    <NavLink to="/teacher/exams" style={({ isActive }) => ({ color: isActive ? '#646cff' : '#ccc', textDecoration: 'none' })}>Exams</NavLink>
                    <NavLink to="/teacher/students" style={({ isActive }) => ({ color: isActive ? '#646cff' : '#ccc', textDecoration: 'none' })}>Students</NavLink>
                    <NavLink to="/teacher/settings" style={({ isActive }) => ({ color: isActive ? '#646cff' : '#ccc', textDecoration: 'none' })}>Settings</NavLink>
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #333' }}>
                    <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '10px' }}>{user?.email}</p>
                    <button
                        onClick={handleLogout}
                        style={{ width: '100%', padding: '8px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}
                    >
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: "20px", background: '#1a1a1a', color: '#fff' }}>
                <NavigationHeader />
                <Outlet />
            </main>

        </div>
    );
};

export default TeacherLayout;