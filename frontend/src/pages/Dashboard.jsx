import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";

const columns = [
  { key: "TODO", label: "TODO", color: "bg-gray-100 border-gray-300" },
  { key: "IN_PROGRESS", label: "IN PROGRESS", color: "bg-blue-50 border-blue-300" },
  { key: "DONE", label: "DONE", color: "bg-green-50 border-green-300" },
];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const fullName = localStorage.getItem("fullName") || "Foydalanuvchi";

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data.data);
    } catch {}
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const openCreate = () => {
    setEditTask(null);
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditTask(task);
    setModalOpen(true);
  };

  const handleSave = async (form) => {
    try {
      // SQLite "id", MongoDB "_id" — ikkalasini tekshiramiz
      const taskId = editTask?.id ?? editTask?._id;

      if (taskId) {
        await api.put(`/tasks/${taskId}`, form);
      } else {
        await api.post("/tasks", form);
      }
      setModalOpen(false);
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      console.error("Saqlashda xato:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Haqiqatan o'chirmoqchimisiz?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("O'chirishda xato:", err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status });
      fetchTasks();
    } catch (err) {
      console.error("Status o'zgartirishda xato:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar fullName={fullName} />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-700">Mening vazifalarim</h2>
          <button
            onClick={openCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            + Yangi vazifa
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => (
            <div key={col.key} className={`rounded-xl border-2 p-4 ${col.color}`}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-gray-600 mb-4">
                {col.label} ({tasks.filter((t) => t.status === col.key).length})
              </h3>
              <div className="flex flex-col gap-3">
                {tasks
                  .filter((t) => t.status === col.key)
                  .map((task) => (
                    <TaskCard
                      key={task.id ?? task._id}
                      task={task}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
                {tasks.filter((t) => t.status === col.key).length === 0 && (
                  <p className="text-sm text-gray-400 text-center py-4">Vazifalar yo'q</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <TaskModal
          task={editTask}
          onClose={() => { setModalOpen(false); setEditTask(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Dashboard;
