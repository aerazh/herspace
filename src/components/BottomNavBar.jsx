import React from 'react';

function BottomNavBar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'week', label: 'WEEK', icon: '/week.png' },
    { id: 'community', label: 'COMMUNITY', icon: '/community.png' },
    { id: 'home', label: 'HOME', icon: '/home.png', isHome: true },
    { id: 'tasks', label: 'TASKS', icon: '/task.png' },
    { id: 'stories', label: 'STORIES', icon: '/stories.png' },
  ];

  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 z-50 py-2 px-2">
      <div className="bottom-nav-inner mx-auto flex justify-around items-end">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`nav-tab ${item.isHome ? 'nav-tab-home' : ''} ${
              activeTab === item.id ? 'active' : ''
            } flex flex-col items-center bg-transparent border-0 cursor-pointer`}
          >
            <img src={item.icon} alt={item.label} className="mb-1" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default BottomNavBar;