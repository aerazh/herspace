function TaskCard({ task, onToggleComplete, onDeleteTask }) {
  return (
    <div className="bg-white rounded-2xl p-3 mb-2 border border-[#F7C8D3] flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-2.5">
        {/* Toggle Complete Button */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          className={`w-5 h-5 rounded-full border-2 border-[#B46A72] flex items-center justify-center text-[10px] cursor-pointer ${
            task.completed ? 'bg-[#B46A72] text-white' : 'bg-white text-transparent'
          }`}
        >
          ✓
        </button>

        <div>
          <div
            className={`text-xs font-medium ${
              task.completed ? 'line-through text-gray-400' : 'text-[#222222]'
            }`}
          >
            {task.title}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#A8B58A] text-white font-title text-[8px] tracking-[1.5px]">
              {task.category}
            </span>
            <span className="text-[10px] text-[#923C45] font-medium">
              Due: {task.dueDate}
            </span>
          </div>
        </div>
      </div>

      {/* Delete Task Button */}
      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        className="text-xs text-[#B46A72] hover:text-[#923C45] px-2 py-1 cursor-pointer"
        title="Remove task"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskCard;