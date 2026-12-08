import React, { useState } from 'react';

function Header({ activeTab, setActiveTab, unreadCount = 2 }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    setDrawerOpen(false);
  };

  return (
    <div className="w-full">
      <header className="sticky top-0 z-40 bg-[#F5EFE4]/95 backdrop-blur-xs px-4 py-3 flex items-center justify-between border-b border-[#B46A72]/20">
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="brand-wordmark text-xl sm:text-2xl bg-transparent border-0 p-0 cursor-pointer"
        >
          HERSPACE
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('notifications')}
            title="Notifications"
            className="relative p-1.5 text-[#923C45] hover:opacity-80 bg-transparent border-0 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="w-6 h-6"
            >
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#923C45]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            title="Profile"
            className="w-8 h-8 rounded-full bg-[#B46A72] text-white font-title text-sm flex items-center justify-center border-0 cursor-pointer hover:bg-[#923C45] transition-colors"
          >
            H
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            title="Menu"
            className="p-1 text-[#4A2529] bg-transparent border-0 cursor-pointer hover:text-[#923C45]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#4A2529]/30"
          />

          <aside className="relative z-10 w-64 bg-[#F5EFE4] h-full p-6 border-l-2 border-[#B46A72] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#B46A72]/20">
                <span className="font-title tracking-[2px] text-sm text-[#923C45]">MENU</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="text-lg text-[#4A2529] bg-transparent border-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <ul className="mt-5 space-y-3 font-title text-xs tracking-[2px] text-[#4A2529] list-none pl-0">
                {[
                  { id: 'home', label: 'HOME' },
                  { id: 'week', label: 'WEEKLY SCHEDULE' },
                  { id: 'tasks', label: 'TASKS' },
                  { id: 'stories', label: 'STORIES' },
                  { id: 'community', label: 'COMMUNITY' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.id)}
                      className={`bg-transparent border-0 p-0 cursor-pointer hover:text-[#923C45] ${
                        activeTab === link.id ? 'text-[#923C45] underline' : ''
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}

                <li className="pt-3 border-t border-[#B46A72]/20">
                  <button
                    type="button"
                    onClick={() => handleNavigate('profile')}
                    className="bg-transparent border-0 p-0 cursor-pointer hover:text-[#923C45]"
                  >
                    PROFILE
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('stories')}
                    className="bg-transparent border-0 p-0 cursor-pointer hover:text-[#923C45]"
                  >
                    SAVED STORIES
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('community')}
                    className="bg-transparent border-0 p-0 cursor-pointer hover:text-[#923C45]"
                  >
                    SAVED DISCUSSIONS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('settings')}
                    className="bg-transparent border-0 p-0 cursor-pointer hover:text-[#923C45]"
                  >
                    SETTINGS
                  </button>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="btn-hs-outline w-full rounded-full cursor-pointer text-center"
            >
              LOG OUT
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Header;