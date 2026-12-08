import React from 'react';

function TaskCard({ task, onToggleTask, onDeleteTask }) {
  return (
    <div
      className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
        task.completed
          ? 'bg-[#F5EFE4]/70 border-[#B46A72]/20 opacity-70'
          : 'bg-white border-[#F7C8D3] shadow-xs'
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleTask(task.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs cursor-pointer transition-colors ${
            task.completed
              ? 'bg-[#A8B58A] border-[#A8B58A] text-white'
              : 'border-[#B46A72] bg-transparent text-transparent hover:border-[#923C45]'
          }`}
        >
          ✓
        </button>

        <div>
          <p
            className={`font-body text-sm m-0 ${
              task.completed ? 'line-through text-[#B99A9E]' : 'text-[#4A2529]'
            }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-title text-[10px] tracking-[1.5px] uppercase px-2.5 py-0.5 rounded-full bg-[#FADCE3] text-[#923C45]">
              {task.category}
            </span>
            {task.dueDate && (
              <span className="font-body text-[11px] text-[#923C45]">Due: {task.dueDate}</span>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        title="Delete task"
        className="text-xs text-[#B99A9E] hover:text-[#923C45] bg-transparent border-0 px-2 cursor-pointer"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskCard;