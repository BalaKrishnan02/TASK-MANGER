import { Trash2, Edit3, Calendar } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, style }) => {
    const getPriorityClass = (priority) => {
        return `badge badge-${priority.toLowerCase()}`;
    };

    const getStatusClass = (status) => {
        return `status-${status.toLowerCase().replace(' ', '-')}`;
    };

    return (
        <div className={`glass-card priority-${task.priority.toLowerCase()}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span className={getPriorityClass(task.priority)}>{task.priority}</span>
                <span className={`badge ${getStatusClass(task.status)}`} style={{ background: 'rgba(255,255,255,0.05)' }}>
                    {task.status}
                </span>
            </div>

            <h3 style={{ marginBottom: '8px', fontSize: '1.25rem' }}>{task.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px', minHeight: '60px' }}>
                {task.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>
                {task.startDate && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.75rem' }}>START:</span>
                        <span>{new Date(task.startDate).toLocaleDateString()} : {new Date(task.startDate).toLocaleTimeString()}</span>
                    </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '0.75rem' }}>DUE:</span>
                    <span>{task.dueDate ? `${new Date(task.dueDate).toLocaleDateString()} : ${new Date(task.dueDate).toLocaleTimeString()}` : 'No due date'}</span>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
                <button
                    onClick={() => onEdit(task)}
                    className="btn btn-outline"
                    style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem' }}
                >
                    <Edit3 size={16} /> Edit
                </button>
                <button
                    onClick={() => onDelete(task._id)}
                    className="btn btn-outline"
                    style={{ padding: '8px 16px', borderRadius: '8px', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                >
                    <Trash2 size={16} /> Delete
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
