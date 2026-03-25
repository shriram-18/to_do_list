import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
import FormModal from '../components/FormModal';
import { Plus } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Filters and Pagination
  const [statusFilter, setStatusFilter] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9;

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, [user, navigate, statusFilter, sortField, page]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      let query = `?page=${page}&limit=${limit}&sort=${sortField}`;
      if (statusFilter) query += `&status=${statusFilter}`;
      
      const res = await api.get(`/tasks${query}`);
      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };

  const handleSubmitTask = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
      } else {
        await api.post('/tasks', taskData);
      }
      fetchTasks();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving task', error);
      alert(error.response?.data?.message || 'Error saving task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task', error);
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Error updating status', error);
    }
  };

  return (
    <div className="dashboard-container container">
      <div className="dashboard-header">
        <h1>My Tasks</h1>
        <button className="primary flex-center" onClick={() => handleOpenModal()}>
          <Plus size={20} /> Add Task
        </button>
      </div>

      <div className="dashboard-controls glass">
        <div className="control-group">
          <label>Filter Status:</label>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All</option>
            <option value="Pending">Pending</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div className="control-group">
          <label>Sort By:</label>
          <select value={sortField} onChange={(e) => { setSortField(e.target.value); setPage(1); }}>
            <option value="createdAt">Newest First</option>
            <option value="-createdAt">Oldest First</option>
            <option value="dueDate">Due Date (Earliest)</option>
            <option value="-dueDate">Due Date (Latest)</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-state"><div className="spinner"></div></div>
      ) : tasks.length === 0 ? (
        <div className="empty-state glass">
          <h2>No tasks found</h2>
          <p>Create a new task or modify your filters.</p>
        </div>
      ) : (
        <>
          <div className="tasks-grid">
            {tasks.map(task => (
              <TaskCard 
                key={task._id} 
                task={task} 
                onEdit={handleOpenModal} 
                onDelete={handleDeleteTask} 
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                disabled={page === 1} 
                className="glass" 
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <span className="page-info">Page {page} of {totalPages}</span>
              <button 
                disabled={page === totalPages} 
                className="glass" 
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <FormModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSubmit={handleSubmitTask} 
        editingTask={editingTask} 
      />
    </div>
  );
};

export default Dashboard;
