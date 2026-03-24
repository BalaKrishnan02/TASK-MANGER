import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { Loader2, Plus } from 'lucide-react';

const Dashboard = ({ showForm, setShowForm }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);
    const { user } = useAuth();

    const fetchTasks = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const response = await axios.get('http://localhost:5000/api/tasks', config);
            setTasks(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching tasks', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    const handleCreateTask = async (formData) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.post('http://localhost:5000/api/tasks', formData, config);
            setShowForm(false);
            fetchTasks();
        } catch (error) {
            console.error('Error creating task:', error);
            alert(error.response?.data?.message || 'Failed to create task');
        }
    };

    const handleUpdateTask = async (formData) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.put(`http://localhost:5000/api/tasks/${editingTask._id}`, formData, config);
            setEditingTask(null);
            fetchTasks();
        } catch (error) {
            alert('Failed to update task');
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
                fetchTasks();
            } catch (error) {
                alert('Failed to delete task');
            }
        }
    };

    const handleEditClick = (task) => {
        setEditingTask(task);
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                <Loader2 size={48} color="var(--primary)" />
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '100px' }}>
            {/* Modal Overlay for Form */}
            {(showForm || editingTask) && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    zIndex: 1000, padding: '20px'
                }}>
                    <div className="glass-card" style={{ maxWidth: '600px', width: '100%', border: '1px solid var(--primary)' }}>
                        <TaskForm
                            task={editingTask}
                            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                            onCancel={() => { setShowForm(false); setEditingTask(null); }}
                        />
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <div className="hero-section">
                <h1 className="hero-title">Manage Your Mission.</h1>
                <p className="hero-subtitle">
                    Track your high-priority projects with precision. You have {tasks.length} active tasks on your board.
                </p>
            </div>

            <div className="task-grid">
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={handleEditClick}
                            onDelete={handleDeleteTask}
                        />
                    ))
                ) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '100px 0' }}>
                        <h2 style={{ color: 'var(--text-muted)' }}>No tasks yet. Create one to get started!</h2>
                        <button
                            className="btn btn-primary"
                            style={{ marginTop: '20px' }}
                            onClick={() => setShowForm(true)}
                        >
                            <Plus size={20} /> Add Your First Task
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
