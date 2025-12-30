import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NavigationHeader from '../components/NavigationHeader';

const OwnerLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const styles = {
        container: { display: 'flex', minHeight: '100vh', backgroundColor: '#1a1a1a', color: '#fff', fontFamily: 'sans-serif' },
        sidebar: { width: '250px', backgroundColor: '#242424', borderRight: '1px solid #333', display: 'flex', flexDirection: 'column', padding: '20px', position: 'fixed', height: '100%', top: 0, left: 0 },
        sidebarTitle: { fontSize: '1.5rem', marginBottom: '30px', color: '#dc3545', fontWeight: 'bold' }, // Red for Owner
        nav: { display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 },
        link: { padding: '12px 15px', textDecoration: 'none', color: '#ccc', borderRadius: '8px', transition: 'background 0.3s, color 0.3s', display: 'block' },
        activeLink: { backgroundColor: '#dc3545', color: 'white' },
        userInfo: { marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #333', fontSize: '0.9rem', color: '#888' },
        content: { marginLeft: '250px', flex: 1, padding: '40px', backgroundColor: '#1a1a1a' },
        logoutBtn: { marginTop: '10px', width: '100%', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
    };

    return (
        <div style={styles.container}>
            <aside style={styles.sidebar}>
                <div style={styles.sidebarTitle}>Admin Panel</div>
                <nav style={styles.nav}>
                    <NavLink to="/owner/dashboard" style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}>Dashboard</NavLink>
                    <NavLink to="/owner/teachers" style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}>Teachers</NavLink>
                    <NavLink to="/owner/subjects" style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}>Subjects</NavLink>
                    <NavLink to="/owner/settings" style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}>Settings</NavLink>
                </nav>
                <div style={styles.userInfo}>
                    <p>Owner: {user?.email}</p>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </div>
            </aside>
            <main style={styles.content}>
                <NavigationHeader />
                <Outlet />
            </main>
        </div>
    );
};

export default OwnerLayout;
