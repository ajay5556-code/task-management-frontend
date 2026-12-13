
import { useEffect, useState } from 'react';
import {
  Plus, RefreshCw, ClipboardList, Clock,
  CheckCircle2, AlertCircle, X, ChevronLeft, ChevronRight
} from 'lucide-react';

import api from '../services/api';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';

const initialForm = {
  title: '',
  description: '',
  status: 'PENDING',
};

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');

  const [form, setForm] = useState(initialForm);
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Backend se tasks fetch karna
  const fetchTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const params = {
        page,
        limit: 10,
        sort: 'desc',
      };

      if (statusFilter) {
        params.status = statusFilter.toLowerCase();
      }

      const response = await api.get('/tasks', { params });

      setTasks(response.data.tasks || []);
      setTotalPages(response.data.totalPages || 0);
      setTotalRecords(response.data.totalRecords || 0);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load tasks.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page, statusFilter]);

  // Add / Update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, form);
      } else {
        await api.post('/tasks', form);
      }

      setForm(initialForm);
      setEditingTask(null);
      setShowForm(false);

      // New task first page par show ho sakta hai
      if (!editingTask && page !== 1) {
        setPage(1);
      } else {
        await fetchTasks();
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to save task.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);

    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'PENDING',
    });

    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete task.'
      );
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
    setForm(initialForm);
  };

  const currentPending = tasks.filter(
    (task) => task.status === 'PENDING'
  ).length;

  const currentProgress = tasks.filter(
    (task) => task.status === 'IN_PROGRESS'
  ).length;

  const currentCompleted = tasks.filter(
    (task) => task.status === 'COMPLETED'
  ).length;

  const stats = [
    {
      title: 'Total Tasks',
      value: totalRecords,
      icon: ClipboardList,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Pending (Current Page)',
      value: currentPending,
      icon: Clock,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      title: 'In Progress (Current Page)',
      value: currentProgress,
      icon: AlertCircle,
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      title: 'Completed (Current Page)',
      value: currentCompleted,
      icon: CheckCircle2,
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Dashboard
            </h1>
            <p className="mt-1 text-slate-500">
              Manage your tasks in one place.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTask(null);
              setForm(initialForm);
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Add New Task
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-800">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Task List Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            My Tasks
          </h2>

          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>

            <button
              onClick={fetchTasks}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50"
              title="Refresh tasks"
            >
              <RefreshCw
                size={19}
                className={loading ? 'animate-spin' : ''}
              />
            </button>
          </div>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h3>

              <button
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Task Title
                </label>

                <input
                  type="text"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Enter task title"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Enter task description"
                  rows="3"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingTask
                      ? 'Update Task'
                      : 'Create Task'}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks */}
        {loading ? (
          <div className="rounded-xl bg-white p-12 text-center text-slate-500">
            Loading tasks...
          </div>
        ) : tasks.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <ClipboardList
              size={45}
              className="mx-auto mb-4 text-slate-300"
            />

            <h3 className="text-lg font-bold text-slate-700">
              No tasks found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Create your first task to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            Page {page} of {totalPages} · {totalRecords} total records
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((previous) => previous - 1)}
              disabled={page <= 1 || loading}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            <button
              onClick={() => setPage((previous) => previous + 1)}
              disabled={page >= totalPages || loading}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
