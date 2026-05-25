const priorityColors = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  LOW: "bg-green-100 text-green-700",
};

const nextStatus = {
  TODO: "IN_PROGRESS",
  IN_PROGRESS: "DONE",
  DONE: "TODO",
};

const statusLabel = {
  TODO: "→ IN_PROGRESS",
  IN_PROGRESS: "→ DONE",
  DONE: "→ TODO",
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  // SQLite "id" qaytaradi, MongoDB "_id" — ikkalasini ham qo'llab-quvvatlaymiz
  const taskId = task.id ?? task._id;

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-2">
      <h3 className="font-semibold text-gray-800">{task.title}</h3>

      {task.description && (
        <p className="text-sm text-gray-500 line-clamp-2">{task.description}</p>
      )}

      <span className={`text-xs font-medium px-2 py-0.5 rounded w-fit ${priorityColors[task.priority]}`}>
        {task.priority}
      </span>

      {task.dueDate && (
        <p className="text-xs text-gray-400">
          📅 {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="flex gap-2 mt-2 flex-wrap">
        <button
          onClick={() => onStatusChange(taskId, nextStatus[task.status])}
          className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100 transition"
        >
          {statusLabel[task.status]}
        </button>
        <button
          onClick={() => onEdit(task)}
          className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200 transition"
        >
          ✏️ Tahrirlash
        </button>
        <button
          onClick={() => onDelete(taskId)}
          className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded hover:bg-red-100 transition"
        >
          🗑️ O'chirish
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
