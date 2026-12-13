import { CalendarDays, Pencil, Trash2 } from 'lucide-react';

function TaskCard({ task, onEdit, onDelete }) {

  const statusStyles = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    IN_PROGRESS: 'bg-blue-100 text-blue-700',
    COMPLETED: 'bg-green-100 text-green-700',
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-IN');
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-800">
          {task.title}
        </h3>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            statusStyles[task.status] || 'bg-slate-100 text-slate-700'
          }`}
        >
          {task.status?.replace('_', ' ')}
        </span>
      </div>

      <p className="mb-4 min-h-10 text-sm text-slate-600">
        {task.description || 'No description provided'}
      </p>

      <div className="mb-4 flex items-center gap-2 text-xs text-slate-500">
        <CalendarDays size={15} />
        Created: {formatDate(task.createdAt)}
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">

        <button
          onClick={() => onEdit(task)}
          className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
        >
          <Pencil size={15} />
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
        >
          <Trash2 size={15} />
          Delete
        </button>

      </div>
    </div>
  );
}

export default TaskCard;