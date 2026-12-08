function BottomNavbar({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FAF4EC] border-t-2 border-[#F7C8D3] py-2 px-2 z-40">
      <div className="max-w-[500px] mx-auto flex justify-around items-end">
        {/* WEEK TAB */}
        <button
          type="button"
          onClick={() => setActiveTab('week')}
          className={`flex flex-col items-center cursor-pointer ${
            activeTab === 'week' ? 'opacity-100 scale-105' : 'opacity-65'
          }`}
        >
          <img src="/week.png" alt="Week" className="w-7 h-7 mb-1 object-contain" />
          <span className="font-title text-[9px] tracking-[1.5px] text-[#923C45]">
            WEEK
          </span>
        </button>

        {/* COMMUNITY TAB */}
        <button
          type="button"
          onClick={() => setActiveTab('community')}
          className={`flex flex-col items-center cursor-pointer ${
            activeTab === 'community' ? 'opacity-100 scale-105' : 'opacity-65'
          }`}
        >
          <img src="/community.png" alt="Community" className="w-7 h-7 mb-1 object-contain" />
          <span className="font-title text-[9px] tracking-[1.5px] text-[#923C45]">
            COMMUNITY
          </span>
        </button>

        {/* HOME TAB */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center cursor-pointer ${
            activeTab === 'home' ? 'opacity-100 scale-110' : 'opacity-70'
          }`}
        >
          <img src="/home.png" alt="Home" className="w-9 h-9 mb-1 object-contain" />
          <span className="font-title text-[9px] tracking-[1.5px] text-[#923C45]">
            HOME
          </span>
        </button>

        {/* TASKS TAB */}
        <button
          type="button"
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center cursor-pointer ${
            activeTab === 'tasks' ? 'opacity-100 scale-105' : 'opacity-65'
          }`}
        >
          <img src="/task.png" alt="Tasks" className="w-7 h-7 mb-1 object-contain" />
          <span className="font-title text-[9px] tracking-[1.5px] text-[#923C45]">
            TASKS
          </span>
        </button>

        {/* STORIES TAB */}
        <button
          type="button"
          onClick={() => setActiveTab('stories')}
          className={`flex flex-col items-center cursor-pointer ${
            activeTab === 'stories' ? 'opacity-100 scale-105' : 'opacity-65'
          }`}
        >
          <img src="/stories.png" alt="Stories" className="w-7 h-7 mb-1 object-contain" />
          <span className="font-title text-[9px] tracking-[1.5px] text-[#923C45]">
            STORIES
          </span>
        </button>
      </div>
    </nav>
  );
}

export default BottomNavbar;