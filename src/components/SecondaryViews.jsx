import React, { useState } from 'react';

export function NotificationsView({ notifications, onMarkAllRead }) {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL'
      ? notifications
      : notifications.filter((n) => n.category === filter);

  return (
    <div className="home-wrapper px-4 space-y-3">
      <div
        className="rounded-full text-center py-2 px-4 shadow-sm"
        style={{ backgroundColor: '#B46A72' }}
      >
        <div className="greeting-script-border">Notifications</div>
        <div className="font-body text-white text-[11px] tracking-[1px]">
          Gentle Updates & Reminders
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5">
        <div className="flex gap-1">
          {['ALL', 'TASKS', 'STORIES', 'COMMUNITY'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className="px-2.5 py-1 rounded-full font-title text-[8px] tracking-[1px] cursor-pointer"
              style={
                filter === f
                  ? { backgroundColor: '#B46A72', color: 'white', border: 'none' }
                  : { backgroundColor: '#FADCE3', color: '#923C45', border: '1px solid #F7C8D3' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onMarkAllRead}
          className="font-title text-[8px] tracking-[1px] bg-transparent border-0 text-[#923C45] underline cursor-pointer"
        >
          READ ALL
        </button>
      </div>

      <div className="big-bento-card ml-5 space-y-2.5">
        {filtered.map((n) => (
          <div
            key={n.id}
            className="p-3 rounded-2xl flex items-center justify-between gap-2"
            style={{
              backgroundColor: n.unread ? 'white' : '#FAF4EC',
              border: n.unread ? '1.5px solid #B46A72' : '1px solid #FADCE3',
            }}
          >
            <div>
              <span className="font-title text-[8px] tracking-[1.5px] text-[#923C45] uppercase">
                {n.category}
              </span>
              <p className="font-body text-xs text-[#4A2529] m-0 mt-0.5">{n.message}</p>
            </div>
            <span className="font-mont text-[9px] text-[#B99A9E] shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfileSettingsView({ mode = 'profile' }) {
  const [displayName, setDisplayName] = useState('Hannah');
  const [bio, setBio] = useState('BSIT Student · Night-shift barista · Lover of soft mornings & mythology.');
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="home-wrapper px-4 space-y-3">
      <div
        className="rounded-full text-center py-2 px-4 shadow-sm"
        style={{ backgroundColor: '#B46A72' }}
      >
        <div className="greeting-script-border">
          {mode === 'settings' ? 'Settings' : 'My Profile'}
        </div>
        <div className="font-body text-white text-[11px] tracking-[1px]">
          For Every Woman You Are Becoming
        </div>
      </div>

      <form onSubmit={handleSave} className="big-bento-card ml-5 space-y-3">
        <div className="flex items-center gap-3">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center font-title text-xl"
            style={{ backgroundColor: '#F7C8D3', border: '2px solid #B46A72', color: '#923C45' }}
          >
            {displayName[0] || 'H'}
          </div>
          <div>
            <h3 className="font-tan text-lg text-[#4A2529] m-0">{displayName}</h3>
            <span className="brand-tagline">member since july 2026</span>
          </div>
        </div>

        <div>
          <label className="font-title text-[9px] tracking-[1.5px] text-[#923C45] block mb-1">
            DISPLAY NAME
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="auth-input w-full rounded-full box-border text-xs"
          />
        </div>

        <div>
          <label className="font-title text-[9px] tracking-[1.5px] text-[#923C45] block mb-1">
            BIO
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="auth-input w-full rounded-3xl box-border text-xs"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          {savedToast ? (
            <span className="font-mont text-[10px] text-[#A8B58A] font-bold">
              ✓ Saved!
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="btn-hs-primary rounded-full py-2 px-5 text-[10px] cursor-pointer"
          >
            SAVE CHANGES
          </button>
        </div>
      </form>
    </div>
  );
}