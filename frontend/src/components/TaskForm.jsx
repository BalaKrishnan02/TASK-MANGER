import { useState, useEffect } from 'react';

const TaskForm = ({ task, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'Pending',
        priority: 'Medium',
        startDate: '',
        dueDate: ''
    });

    useEffect(() => {
        if (task) {
            const formatDate = (dateString) => {
                if (!dateString) return '';
                return new Date(dateString).toISOString().slice(0, 16);
            };

            setFormData({
                title: task.title,
                description: task.description,
                status: task.status,
                priority: task.priority,
                startDate: formatDate(task.startDate),
                dueDate: formatDate(task.dueDate)
            });
        }
    }, [task]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <h2 style={{ marginBottom: '24px' }}>{task ? 'Edit Task' : 'Create New Task'}</h2>

            <div className="form-group">
                <label>Title</label>
                <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter task title"
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    placeholder="Enter task description"
                ></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                    <label>Status</label>
                    <select name="status" className="form-control" value={formData.status} onChange={handleChange}>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Priority</label>
                    <select name="priority" className="form-control" value={formData.priority} onChange={handleChange}>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                    <label>Start Date & Time</label>
                    <input
                        type="datetime-local"
                        name="startDate"
                        className="form-control"
                        value={formData.startDate}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Due Date & Time</label>
                    <input
                        type="datetime-local"
                        name="dueDate"
                        className="form-control"
                        value={formData.dueDate}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    {task ? 'Update Task' : 'Create Task'}
                </button>
                <button type="button" onClick={onCancel} className="btn btn-outline" style={{ flex: 1 }}>
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
