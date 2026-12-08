import React, { useState } from 'react';

const TASK_CATEGORIES = ['SCHOOL', 'WORK', 'FINANCE', 'PERSONAL', 'HOME', 'HEALTH'];

const DEFAULT_BOARD_ITEMS = {
  SCHOOL: ['RESEARCH', 'USERDES'],
  WORK: ['CAFE SHIFT', 'INVENTORY'],
  FINANCE: ['PAY RENT', 'BUDGET'],
  PERSONAL: ['RENEW ID', 'JOURNAL'],
  HOME: ['LAUNDRY', 'GROCERIES'],
  HEALTH: ['VITAMINS', 'PILATES'],
};

function TasksSection({ tasks, onAddTask, onToggleTask }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeCategoryModal, setActiveCategoryModal] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('SCHOOL');

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    onAddTask({
      id: Date.now(),
      title: newTaskTitle.trim().toUpperCase(),
      category: newTaskCategory,
      dueDate: null,
      completed: false,
    });

    setNewTaskTitle('');
    setShowAddModal(false);
  };

  const getCategoryTasks = (cat) => {
    const userCreated = tasks.filter(
      (t) => t.category.toUpperCase() === cat
    );
    if (userCreated.length > 0) return userCreated;
    return (DEFAULT_BOARD_ITEMS[cat] || []).map((label, idx) => ({
      id: `${cat}-${idx}`,
      title: label,
      category: cat,
      completed: false,
      isDefault: true,
    }));
  };

  return (
    <div className="my-container px-4">
      {/* TOP 2-COLUMN GRID: 7 cols Category Box / 5 cols Reminders & Deadlines */}
      <div className="grid grid-cols-12 gap-3 mb-5 items-start">
        {/* LEFT 7 COLS: ADD TASK + 6 SAGE PILL BUTTONS */}
        <div className="col-span-7">
          <div className="category-box">
            <div className="bg-white py-2 px-3 flex justify-center items-center gap-2">
              <i className="bi bi-journal-heart" style={{ fontSize: '1.2rem', color: '#A9686E' }} />
              <span
                className="font-title"
                style={{ fontSize: '10px', letterSpacing: '2px', color: '#A9686E' }}
              >
                ADD TASK
              </span>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="rounded-full p-0 flex items-center justify-center border-0 cursor-pointer"
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: '#A9686E',
                  color: 'white',
                  fontWeight: 'bold',
                }}
              >
                +
              </button>
            </div>

            <div className="p-3">
              {TASK_CATEGORIES.map((cat, index) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategoryModal(cat)}
                  className={`sage-pill-btn font-title cursor-pointer ${
                    index === TASK_CATEGORIES.length - 1 ? '!mb-0' : ''
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 text-white text-[8px]"
                    style={{ backgroundColor: '#A9686E' }}
                  >
                    {">"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 5 COLS: REMINDERS + DEADLINES */}
        <div className="col-span-5 flex flex-col gap-3">
          <div className="side-white-card p-3">
            <div
              className="text-center font-title mb-2"
              style={{ fontSize: '10px', letterSpacing: '2px', color: '#A9686E' }}
            >
              REMINDERS
            </div>

            <div className="flex items-start gap-1 mb-1.5">
              <i className="bi bi-flower3 shrink-0" style={{ color: '#A8B58A', fontSize: '10px' }} />
              <span className="font-mont text-[7.5px] font-semibold text-[#222] leading-tight">
                TAKE VITAMINS (8PM)
              </span>
            </div>

            <div className="flex items-start gap-1 mb-1.5">
              <i className="bi bi-flower3 shrink-0" style={{ color: '#A8B58A', fontSize: '10px' }} />
              <span className="font-mont text-[7.5px] font-semibold text-[#222] leading-tight">
                RENEW ID
              </span>
            </div>

            <div className="flex items-start gap-1">
              <i className="bi bi-flower3 shrink-0" style={{ color: '#A8B58A', fontSize: '10px' }} />
              <span className="font-mont text-[7.5px] font-semibold text-[#222] leading-tight">
                SUBMIT SCHOLARSHIP REQUIREMENTS
              </span>
            </div>
          </div>

          <div className="side-white-card p-3">
            <div
              className="text-center font-title mb-2"
              style={{ fontSize: '10px', letterSpacing: '2px', color: '#A9686E' }}
            >
              DEADLINES
            </div>

            <div className="flex items-start gap-1 mb-2">
              <i
                className="bi bi-exclamation-lg shrink-0"
                style={{ color: '#B46A72', fontSize: '14px', lineHeight: 1 }}
              />
              <span className="font-mont text-[7.5px] font-semibold text-[#222] leading-tight">
                RESEARCH DUE TOMORROW
              </span>
            </div>

            <div className="flex justify-between items-end">
              <div className="flex items-start gap-1">
                <i
                  className="bi bi-exclamation-lg shrink-0"
                  style={{ color: '#B46A72', fontSize: '14px', lineHeight: 1 }}
                />
                <span className="font-mont text-[7.5px] font-semibold text-[#222] leading-tight">
                  RENT DUE DATE TOMORROW
                </span>
              </div>
              <i
                className="bi bi-journal-heart shrink-0"
                style={{ fontSize: '1.4rem', color: '#B46A72' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SLATE BLUE TO DO BOARD */}
      <div className="todo-board">
        <div className="bg-white py-2 text-center flex justify-center items-center gap-2">
          <i className="bi bi-journal-heart" style={{ fontSize: '1.3rem', color: '#A9686E' }} />
          <span
            className="font-title"
            style={{ fontSize: '12px', letterSpacing: '4px', color: '#A9686E' }}
          >
            TO DO
          </span>
        </div>

        <div className="p-3">
          <div className="grid grid-cols-3 gap-2">
            {TASK_CATEGORIES.map((cat) => {
              const items = getCategoryTasks(cat).slice(0, 2);
              return (
                <div
                  key={cat}
                  className="todo-mini-card text-center flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="font-title mb-2"
                      style={{ fontSize: '8.5px', letterSpacing: '2px', color: '#222' }}
                    >
                      {cat}
                    </div>
                    <div className="text-left px-1">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-1 mb-1.5">
                          <i
                            className="bi bi-flower3 shrink-0"
                            style={{ color: '#A9686E', fontSize: '9px' }}
                          />
                          <span className="font-title text-[7px] text-[#222] truncate">
                            {item.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCategoryModal(cat)}
                    className="bg-transparent border-0 p-0 font-title cursor-pointer mt-1"
                    style={{ fontSize: '6.5px', color: '#923C45' }}
                  >
                    SEE ALL{' '}
                    <span
                      className="rounded-full px-1 text-white"
                      style={{ backgroundColor: '#A9686E', fontSize: '6px' }}
                    >
                      {">"}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ADD NEW TASK MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowAddModal(false)}
            className="fixed inset-0 bg-black/35"
          />
          <div
            className="relative z-10 w-full max-w-[400px] rounded-3xl p-5"
            style={{ backgroundColor: '#FAF4EC', border: '2px solid #F7C8D3' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-title text-sm" style={{ color: '#923C45', letterSpacing: '2px' }}>
                ADD NEW TASK
              </span>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="bg-transparent border-0 text-[#923C45] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="font-title block mb-1" style={{ fontSize: '11px', color: '#923C45' }}>
                  TASK NAME :
                </label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g., Submit Research Paper"
                  className="auth-input w-full rounded-full box-border text-xs"
                />
              </div>

              <div>
                <label className="font-title block mb-1" style={{ fontSize: '11px', color: '#923C45' }}>
                  CATEGORY :
                </label>
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value)}
                  className="auth-input w-full rounded-full text-xs"
                >
                  {TASK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full font-title text-white border-0 cursor-pointer"
                style={{ backgroundColor: '#B46A72', letterSpacing: '2px' }}
              >
                ADD TASK
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY TASKS DETAIL MODAL (replaces school-tasks.html, work-tasks.html, etc.) */}
      {activeCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveCategoryModal(null)}
            className="fixed inset-0 bg-black/35"
          />
          <div
            className="relative z-10 w-full max-w-[400px] rounded-3xl p-5"
            style={{ backgroundColor: '#FAF4EC', border: '2px solid #F7C8D3' }}
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#F7C8D3]">
              <span className="font-title text-xs" style={{ color: '#923C45', letterSpacing: '2px' }}>
                {activeCategoryModal} TASKS
              </span>
              <button
                type="button"
                onClick={() => setActiveCategoryModal(null)}
                className="bg-transparent border-0 text-[#923C45] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {getCategoryTasks(activeCategoryModal).map((item) => (
                <div
                  key={item.id}
                  onClick={() => !item.isDefault && onToggleTask(item.id)}
                  className="p-2.5 rounded-2xl bg-white border border-[#F7C8D3] flex items-center gap-2 cursor-pointer"
                >
                  <i className="bi bi-flower3" style={{ color: '#B46A72' }} />
                  <span
                    className={`font-mont text-xs font-semibold ${
                      item.completed ? 'line-through text-[#B99A9E]' : 'text-[#222]'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setNewTaskCategory(activeCategoryModal);
                setActiveCategoryModal(null);
                setShowAddModal(true);
              }}
              className="w-full py-2 rounded-full font-title text-white border-0 text-xs cursor-pointer"
              style={{ backgroundColor: '#A8B58A', letterSpacing: '2px' }}
            >
              + ADD TO {activeCategoryModal}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TasksSection;