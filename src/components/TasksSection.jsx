import React, { useState } from 'react';
import TaskCard from './TaskCard';

const CATEGORIES = ['All', 'School', 'Work', 'Personal', 'Health', 'Goals', 'Errands'];

function TasksSection({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState('School');
  const [taskDueDate, setTaskDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskTitle.trim() === '') return;

    onAddTask({
      id: Date.now(),
      title: taskTitle.trim(),
      category: taskCategory,
      dueDate: taskDueDate !== '' ? taskDueDate : null,
      completed: false,
    });

    setTaskTitle('');
    setTaskDueDate('');
  };

  const filteredTasks =
    selectedCategory === 'All'
      ? tasks
      : tasks.filter((t) => t.category === selectedCategory);

  const upcomingDeadlines = tasks.filter((t) => !t.completed && t.dueDate);

  return (
    <section className="max-w-5xl mx-auto px-4 pt-5 pb-28">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-title text-lg tracking-[2px] text-[#923C45] uppercase m-0">
          MY TASKS
        </h2>
        <span className="font-tagline text-[#A8B58A] text-base">
          organize your days with grace
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-title tracking-[1.5px] uppercase transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#B46A72] text-white border border-[#B46A72]'
                : 'bg-[#FADCE3]/60 text-[#923C45] border border-[#F7C8D3] hover:bg-[#FADCE3]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2 space-y-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-3xl border-2 border-[#F7C8D3] flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              placeholder="Add a new task..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="auth-input flex-1 rounded-full"
            />
            <select
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
              className="auth-input rounded-full text-xs"
            >
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Due (e.g. Fri 5PM)"
              value={taskDueDate}
              onChange={(e) => setTaskDueDate(e.target.value)}
              className="auth-input sm:w-36 rounded-full"
            />
            <button
              type="submit"
              className="btn-hs-primary rounded-full cursor-pointer shrink-0"
            >
              ADD
            </button>
          </form>

          <div className="space-y-2.5">
            {filteredTasks.length === 0 ? (
              <p className="font-body text-center text-sm text-[#B99A9E] py-8 bg-white rounded-3xl border border-[#F7C8D3]">
                No tasks in {selectedCategory} yet.
              </p>
            ) : (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleTask={onToggleTask}
                  onDeleteTask={onDeleteTask}
                />
              ))
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#FADCE3] p-5 rounded-3xl border-2 border-[#F7C8D3]">
            <h3 className="font-title text-xs tracking-[2px] text-[#923C45] uppercase mb-2.5">
              REMINDERS
            </h3>
            <ul className="font-body text-xs text-[#4A2529] space-y-2 list-disc pl-4 m-0">
              <li>Review USERDES wireframes before 9:30 AM class</li>
              <li>Pack charger & notes for night shift</li>
            </ul>
          </div>

          <div className="bg-[#A8B58A]/25 p-5 rounded-3xl border-2 border-[#A8B58A]">
            <h3 className="font-title text-xs tracking-[2px] text-[#4A2529] uppercase mb-2.5">
              DEADLINES
            </h3>
            {upcomingDeadlines.length === 0 ? (
              <p className="font-body text-xs text-[#4A2529] m-0">No upcoming deadlines!</p>
            ) : (
              <ul className="font-body text-xs text-[#4A2529] space-y-2 list-none pl-0 m-0">
                {upcomingDeadlines.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between border-b border-[#A8B58A]/40 pb-1.5"
                  >
                    <span className="truncate pr-2">{item.title}</span>
                    <span className="font-semibold text-[#923C45] shrink-0">{item.dueDate}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TasksSection;