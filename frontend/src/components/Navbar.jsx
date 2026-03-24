import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, CheckSquare, PlusCircle } from 'lucide-react';

const Navbar = ({ onAddTask }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass">
            <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
                <CheckSquare size={32} color="#6366f1" />
                <span>TaskMaster</span>
            </Link>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                {user ? (
                    <>
                        <span style={{ color: 'var(--text-muted)' }}>Hello, {user.name}</span>
                        <button className="btn btn-primary" onClick={onAddTask}>
                            <PlusCircle size={20} />
                            New Task
                        </button>
                        <button className="btn btn-outline" onClick={handleLogout}>
                            <LogOut size={20} />
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-outline" style={{ textDecoration: 'none' }}>Login</Link>
                        <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
