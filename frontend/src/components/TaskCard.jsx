import React from 'react';
import { format } from 'date-fns';
import { Edit2, Trash2 } from 'lucide-react';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'status-completed';
      case 'In-Progress': return 'status-progress';
      default: return 'status-pending';
    }
  };

  return (
    <div className={`task-card glass ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <div className="task-actions">
          <button className="icon-btn edit" onClick={() => onEdit(task)} aria-label="Edit Task">
            <Edit2 size={16} />
          </button>
          <button className="icon-btn delete" onClick={() => onDelete(task._id)} aria-label="Delete Task">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-footer">
        <span className="task-date">
          Due: {task.dueDate ? format(new Date(task.dueDate), 'MMM dd, yyyy') : 'No Date'}
        </span>
        <select 
          className="task-status-select" 
          value={task.status} 
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
