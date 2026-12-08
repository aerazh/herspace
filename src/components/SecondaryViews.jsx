import React, { useState } from 'react';

export function NotificationsView({ notifications, onMarkAllRead }) {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL'
      ? notifications
      : notifications.filter((n) => n.category === filter);

  return (
    <section className="max-w-3xl mx-auto px-4 pt-5 pb-28 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-title text-lg tracking-[2px] text-[#923C45] uppercase m-0">
          NOTIFICATIONS
        </h2>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="btn-hs-outline rounded-full py-1.5 px-4 text-xs cursor-pointer"
        >
          MARK ALL AS READ
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['ALL', 'TASKS', 'STORIES', 'COMMUNITY'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full font-title text-xs tracking-[1.5px] cursor-pointer ${
              filter === f
                ? 'bg-[#B46A72] text-white border-0'
                : 'bg-[#FADCE3]/70 text-[#923C45] border border-[#F7C8D3]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-3xl border-2 flex items-center justify-between ${
              n.unread
                ? 'bg-white border-[#B46A72]'
                : 'bg-[#FAF4EC] border-[#F7C8D3] opacity-80'
            }`}
          >
            <div>
              <span className="font-title text-[10px] tracking-[1.5px] text-[#923C45] uppercase">
                {n.category}
              </span>
              <p className="font-body text-sm text-[#4A2529] m-0 mt-0.5">{n.message}</p>
            </div>
            <span className="font-body text-xs text-[#B99A9E] shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </section>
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
    <section className="max-w-3xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <h2 className="font-title text-lg tracking-[2px] text-[#923C45] uppercase m-0">
        {mode === 'settings' ? 'ACCOUNT SETTINGS' : 'MY PROFILE'}
      </h2>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 border-2 border-[#F7C8D3] space-y-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#B46A72] text-white font-title text-2xl flex items-center justify-center">
            {displayName[0] || 'H'}
          </div>
          <div>
            <h3 className="font-tan text-xl text-[#4A2529] m-0">{displayName}</h3>
            <span className="font-tagline text-[#A8B58A] text-base">
              member since july 2026
            </span>
          </div>
        </div>

        <div>
          <label className="font-title text-xs tracking-[1.5px] text-[#923C45] block mb-1">
            DISPLAY NAME
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="auth-input w-full rounded-full box-border"
          />
        </div>

        <div>
          <label className="font-title text-xs tracking-[1.5px] text-[#923C45] block mb-1">
            BIO
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="auth-input w-full rounded-3xl box-border"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedToast ? (
            <span className="font-body text-xs text-[#A8B58A] font-semibold">
              ✓ Changes saved!
            </span>
          ) : (
            <span />
          )}
          <button type="submit" className="btn-hs-primary rounded-full cursor-pointer">
            SAVE CHANGES
          </button>
        </div>
      </form>
    </section>
  );
}