// src/components/TaskCard.jsx
import React from 'react';

function TaskCard({ task, onToggleTask, onDeleteTask }) {
  return (
    <div
      className="flex items-center justify-between p-3 rounded-2xl transition-all"
      style={{
        backgroundColor: task.completed ? '#FAF4EC' : '#FAF8F8',
        border: '1px solid #FADCE3',
        opacity: task.completed ? 0.65 : 1,
      }}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onToggleTask(task.id)}
          className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] cursor-pointer shrink-0"
          style={
            task.completed
              ? { backgroundColor: '#A8B58A', border: '2px solid #A8B58A', color: 'white' }
              : { backgroundColor: 'white', border: '2px solid #B46A72', color: 'transparent' }
          }
        >
          ✓
        </button>

        <div>
          <p
            className={`font-mont text-xs font-bold m-0 ${
              task.completed ? 'line-through text-[#B99A9E]' : 'text-[#222]'
            }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className="font-title text-[8px] tracking-[1px] uppercase px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#FADCE3', color: '#923C45' }}
            >
              {task.category}
            </span>
            {task.dueDate && (
              <span className="font-mont text-[9px] font-semibold text-[#923C45]">
                Due: {task.dueDate}
              </span>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        className="text-xs text-[#B99A9E] hover:text-[#923C45] bg-transparent border-0 px-1.5 cursor-pointer"
        title="Delete"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskCard;