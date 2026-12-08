import React, { useState } from 'react';

function Header({ setActiveTab, unreadCount = 2 }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    setDrawerOpen(false);
  };

  return (
    <>
      {/* TOP BAR matching home.html */}
      <div className="max-w-[500px] mx-auto px-4 pt-3 mb-3 flex justify-between items-center">
        {/* Left Flower Menu Trigger */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="p-0 border-0 bg-transparent cursor-pointer"
          title="Menu"
        >
          <i className="bi bi-flower1" style={{ fontSize: '2rem', color: '#B46A72' }} />
        </button>

        {/* Center Logo + Wordmark + Tagline */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="text-center bg-transparent border-0 p-0 cursor-pointer"
        >
          <img src="/logo.png" alt="logo" className="mx-auto" style={{ width: '38px' }} />
          <span className="brand-wordmark text-xs block mt-0.5">HERSPACE</span>
          <div className="brand-tagline">for every woman you are becoming</div>
        </button>

        {/* Right Envelope + H Avatar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('notifications')}
            className="relative bg-transparent border-0 p-0 cursor-pointer"
            title="Notifications"
          >
            <i className="bi bi-envelope-heart" style={{ fontSize: '1.5rem', color: '#B46A72' }} />
            {unreadCount > 0 && (
              <span
                className="absolute -top-0.5 -right-1 w-2.5 h-2.5 rounded-full border border-white"
                style={{ backgroundColor: '#923C45' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className="rounded-full flex items-center justify-center font-bold cursor-pointer"
            style={{
              width: '36px',
              height: '36px',
              backgroundColor: '#F7C8D3',
              border: '2px solid #B46A72',
              color: '#923C45',
            }}
            title="Profile"
          >
            H
          </button>
        </div>
      </div>

      {/* LEFT OFFCANVAS DRAWER matching home.html */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/30"
          />

          <aside
            className="relative z-10 w-64 h-full p-5 flex flex-col justify-between"
            style={{ backgroundColor: '#FAF4EC', borderRight: '1px solid #F7C8D3' }}
          >
            <div>
              <div
                className="flex items-center justify-between pb-3"
                style={{ borderBottom: '1px solid #F7C8D3' }}
              >
                <div className="flex items-center gap-2 font-title" style={{ color: '#923C45', letterSpacing: '3px' }}>
                  <img src="/logo.png" width="32" alt="" /> MENU
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="bg-transparent border-0 text-lg cursor-pointer"
                  style={{ color: '#923C45' }}
                >
                  ✕
                </button>
              </div>

              <ul className="mt-4 space-y-3 list-none pl-0">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('profile')}
                    className="font-title bg-transparent border-0 p-0 cursor-pointer hover:opacity-75"
                    style={{ color: '#923C45', letterSpacing: '2px' }}
                  >
                    PROFILE
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('stories')}
                    className="font-title bg-transparent border-0 p-0 cursor-pointer hover:opacity-75"
                    style={{ color: '#923C45', letterSpacing: '2px' }}
                  >
                    SAVED STORIES
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('community')}
                    className="font-title bg-transparent border-0 p-0 cursor-pointer hover:opacity-75"
                    style={{ color: '#923C45', letterSpacing: '2px' }}
                  >
                    SAVED DISCUSSIONS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('settings')}
                    className="font-title bg-transparent border-0 p-0 cursor-pointer hover:opacity-75"
                    style={{ color: '#923C45', letterSpacing: '2px' }}
                  >
                    SETTINGS
                  </button>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="w-full py-2.5 rounded-full font-title border-0 cursor-pointer"
              style={{ backgroundColor: '#F7C8D3', color: '#923C45', letterSpacing: '2px' }}
            >
              LOG OUT
            </button>
          </aside>
        </div>
      )}
    </>
  );
}

export default Header;