import { useState } from 'react';
import TaskCard from './TaskCard';

function TasksSection({ tasks, onAddTask, onToggleComplete, onDeleteTask }) {
  // Interactive Filter State
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Controlled Form Modal States (Beginner explicit separate states)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState('SCHOOL');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [formError, setFormError] = useState('');

  const categories = ['ALL', 'SCHOOL', 'WORK', 'FINANCE', 'PERSONAL', 'HOME', 'HEALTH'];

  // Filter tasks based on selected category pill
  const filteredTasks = tasks.filter(function (item) {
    if (selectedCategory === 'ALL') {
      return true;
    }
    return item.category === selectedCategory;
  });

  // Handle Add Task Form Submission with Validation
  function handleFormSubmit(e) {
    e.preventDefault();

    if (taskTitle.trim() === '') {
      setFormError('Please enter a task name before saving.');
      return;
    }

    const newTaskObject = {
      id: Date.now(),
      title: taskTitle,
      category: taskCategory,
      dueDate: taskDueDate !== '' ? taskDueDate : 'Tomorrow',
      completed: false,
    };

    onAddTask(newTaskObject);

    // Reset form inputs and close modal
    setTaskTitle('');
    setTaskCategory('SCHOOL');
    setTaskDueDate('');
    setFormError('');
    setIsModalOpen(false);
  }

  return (
    <div>
      {/* TOP 2-COLUMN GRID: Left Pink Category Box | Right Reminders & Deadlines */}
      <div className="grid grid-cols-12 gap-3 mb-5 items-start">
        {/* Left Column (7 cols) */}
        <div className="col-span-7 bg-[#F7C8D3] border border-[#F7C8D3] shadow-[7px_7px_0px_#C9969B]">
          {/* White Top Bar: ADD TASK + */}
          <div className="bg-white py-2 px-3 flex justify-center items-center gap-2">
            <span className="text-[#A9686E] text-sm">♥</span>
            <span className="font-title text-[10px] tracking-[2px] text-[#A9686E]">
              ADD TASK
            </span>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-5 h-5 rounded-full bg-[#A9686E] text-white font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              +
            </button>
          </div>

          {/* Sage Category Filter Buttons */}
          <div className="p-3 flex flex-col gap-2">
            {categories.map(function (cat) {
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-2 font-title text-[9px] tracking-[2.5px] flex justify-between items-center cursor-pointer transition ${
                    selectedCategory === cat
                      ? 'bg-[#8E3F47] text-white'
                      : 'bg-[#A8B58A] text-white hover:bg-[#96a477]'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="w-4 h-4 rounded-full bg-[#A9686E] text-white text-[9px] flex items-center justify-center">
                    {'>'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (5 cols): Reminders & Deadlines */}
        <div className="col-span-5 flex flex-col gap-3">
          {/* REMINDERS CARD */}
          <div className="bg-white rounded-[26px] p-3 border border-[#F7C8D3] shadow-[7px_7px_0px_#C9969B]">
            <div className="text-center font-title text-[10px] tracking-[2px] text-[#A9686E] mb-2">
              REMINDERS
            </div>
            <div className="flex items-start gap-1.5 mb-1.5 text-[8px] font-semibold text-[#222]">
              <span className="text-[#A8B58A]">✿</span>
              <span>TAKE VITAMINS (8PM)</span>
            </div>
            <div className="flex items-start gap-1.5 mb-1.5 text-[8px] font-semibold text-[#222]">
              <span className="text-[#A8B58A]">✿</span>
              <span>RENEW SCHOOL ID</span>
            </div>
            <div className="flex items-start gap-1.5 text-[8px] font-semibold text-[#222]">
              <span className="text-[#A8B58A]">✿</span>
              <span>SUBMIT SCHOLARSHIP FORM</span>
            </div>
          </div>

          {/* DEADLINES CARD */}
          <div className="bg-white rounded-[26px] p-3 border border-[#F7C8D3] shadow-[7px_7px_0px_#C9969B]">
            <div className="text-center font-title text-[10px] tracking-[2px] text-[#A9686E] mb-2">
              DEADLINES
            </div>
            <div className="flex items-start gap-1.5 mb-2 text-[8px] font-semibold text-[#222]">
              <span className="text-[#B46A72] font-bold">!</span>
              <span>RESEARCH DUE TOMORROW</span>
            </div>
            <div className="flex items-start gap-1.5 text-[8px] font-semibold text-[#222]">
              <span className="text-[#B46A72] font-bold">!</span>
              <span>RENT DUE DATE TOMORROW</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SLATE-BLUE TO DO BOARD */}
      <div className="bg-[#A9B8C6] rounded-[28px] shadow-[8px_8px_0px_#7F8A94] overflow-hidden">
        <div className="bg-white py-2.5 px-4 flex justify-between items-center">
          <span className="font-title text-xs tracking-[3px] text-[#A9686E]">
            ♥ TO DO ({selectedCategory})
          </span>
          <span className="text-[10px] font-semibold text-[#923C45]">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        <div className="p-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-[#F7C8D3] rounded-2xl p-4 text-center text-xs text-[#923C45]">
              No tasks in {selectedCategory} yet. Click + to add one!
            </div>
          ) : (
            filteredTasks.map(function (taskItem) {
              return (
                <TaskCard
                  key={taskItem.id}
                  task={taskItem}
                  onToggleComplete={onToggleComplete}
                  onDeleteTask={onDeleteTask}
                />
              );
            })
          )}
        </div>
      </div>

      {/* ADD TASK MODAL (Controlled Form) */}
      {isModalOpen === true ? (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-[#FAF4EC] rounded-[32px] p-5 w-full max-w-[400px] border-2 border-[#F7C8D3] shadow-xl">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-title text-xs tracking-[2px] text-[#923C45]">
                ADD NEW TASK
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  setFormError('');
                }}
                className="text-[#923C45] font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {formError !== '' ? (
              <div className="bg-[#F7C8D3] text-[#923C45] text-xs p-2.5 rounded-xl mb-3">
                {formError}
              </div>
            ) : null}

            <form onSubmit={handleFormSubmit}>
              <div className="mb-3">
                <label className="block font-title text-[10px] tracking-[2px] text-[#923C45] mb-1">
                  TASK NAME :
                </label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g., Submit React USERDES Activity"
                  className="w-full rounded-full px-4 py-2 text-xs bg-white border-2 border-[#F7C8D3] focus:outline-none"
                />
              </div>

              <div className="mb-3">
                <label className="block font-title text-[10px] tracking-[2px] text-[#923C45] mb-1">
                  CATEGORY :
                </label>
                <select
                  value={taskCategory}
                  onChange={(e) => setTaskCategory(e.target.value)}
                  className="w-full rounded-full px-4 py-2 text-xs bg-white border-2 border-[#F7C8D3] focus:outline-none"
                >
                  <option value="SCHOOL">SCHOOL</option>
                  <option value="WORK">WORK</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="PERSONAL">PERSONAL</option>
                  <option value="HOME">HOME</option>
                  <option value="HEALTH">HEALTH</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block font-title text-[10px] tracking-[2px] text-[#923C45] mb-1">
                  DUE DATE :
                </label>
                <input
                  type="text"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  placeholder="e.g., Dec 12, 2026"
                  className="w-full rounded-full px-4 py-2 text-xs bg-white border-2 border-[#F7C8D3] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#B46A72] text-white font-title text-[10px] tracking-[2px] cursor-pointer hover:bg-[#923C45]"
              >
                SAVE TASK
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default TasksSection;