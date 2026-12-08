import { useState } from 'react';

function Header({ activeTab, setActiveTab }) {
  // useState #1: Toggle state for the sliding Offcanvas side menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleOpenMenu() {
    setIsMenuOpen(true);
  }

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  function handleMenuLinkClick(tabName) {
    setActiveTab(tabName);
    setIsMenuOpen(false);
  }

  return (
    <div>
      {/* Top App Header Bar */}
      <div className="flex justify-between items-center mb-3 pt-3">
        {/* Flower Menu Button */}
        <button
          type="button"
          onClick={handleOpenMenu}
          className="text-[#B46A72] text-3xl cursor-pointer hover:opacity-80"
          title="Open Menu"
        >
          ✿
        </button>

        {/* Center Logo & Tagline */}
        <div className="text-center">
          <img
            src="/logo.png"
            alt="HERSPACE Logo"
            className="w-10 h-10 mx-auto object-contain"
          />
          <div className="font-title text-xs tracking-[3px] text-[#923C45] mt-1">
            HERSPACE
          </div>
          <div className="font-script text-xs text-[#8E9B72]">
            for every woman you are becoming
          </div>
        </div>

        {/* Right Notification Envelope + Profile Avatar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('stories')}
            className="relative text-[#B46A72] text-xl cursor-pointer"
            title="Notifications"
          >
            ✉
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#923C45] border border-white"></span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="w-9 h-9 rounded-full bg-[#F7C8D3] border-2 border-[#B46A72] text-[#923C45] font-bold flex items-center justify-center text-sm cursor-pointer"
          >
            H
          </button>
        </div>
      </div>

      {/* Sliding Offcanvas Drawer (Conditional Rendering with useState) */}
      {isMenuOpen === true ? (
        <div className="fixed inset-0 z-50 flex">
          {/* Drawer Panel */}
          <div className="w-72 bg-[#FAF4EC] h-full p-5 flex flex-col justify-between border-r-2 border-[#F7C8D3] shadow-xl">
            <div>
              <div className="flex justify-between items-center pb-3 mb-4 border-b border-[#F7C8D3]">
                <div className="flex items-center gap-2 font-title text-sm tracking-[3px] text-[#923C45]">
                  <img src="/logo.png" alt="Logo" className="w-7 h-7" />
                  <span>MENU</span>
                </div>
                <button
                  type="button"
                  onClick={handleCloseMenu}
                  className="text-[#923C45] font-bold text-lg cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <ul className="flex flex-col gap-3">
                <li>
                  <button
                    type="button"
                    onClick={() => handleMenuLinkClick('home')}
                    className="font-title text-xs tracking-[2px] text-[#923C45] hover:underline cursor-pointer"
                  >
                    HOME DASHBOARD
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMenuLinkClick('tasks')}
                    className="font-title text-xs tracking-[2px] text-[#923C45] hover:underline cursor-pointer"
                  >
                    MY TASKS & DEADLINES
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMenuLinkClick('stories')}
                    className="font-title text-xs tracking-[2px] text-[#923C45] hover:underline cursor-pointer"
                  >
                    SAVED STORIES LIBRARY
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleMenuLinkClick('community')}
                    className="font-title text-xs tracking-[2px] text-[#923C45] hover:underline cursor-pointer"
                  >
                    COMMUNITY DISCUSSIONS
                  </button>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleCloseMenu}
              className="w-full py-2.5 rounded-full bg-[#F7C8D3] text-[#923C45] font-title text-xs tracking-[2px] cursor-pointer"
            >
              CLOSE MENU
            </button>
          </div>

          {/* Dark Backdrop Click to Close */}
          <div
            onClick={handleCloseMenu}
            className="flex-1 bg-black/30"
          ></div>
        </div>
      ) : null}
    </div>
  );
}

export default Header;