import React, { useState } from 'react';

const DAYS = [
  { short: 'MON', date: '27' },
  { short: 'TUE', date: '28' },
  { short: 'WED', date: '29' },
  { short: 'THU', date: '30', isToday: true },
  { short: 'FRI', date: '31' },
  { short: 'SAT', date: '01' },
  { short: 'SUN', date: '02' },
];

function WeekSection({ scheduleEvents, onAddScheduleEvent, tasks }) {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('commitment');
  const [eventType, setEventType] = useState('SCHOOL');
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 90;

  const openModal = (mode) => {
    setModalMode(mode);
    setShowModal(true);
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!title.trim() || !time.trim()) return;

    onAddScheduleEvent({
      id: Date.now(),
      title: title.trim().toUpperCase(),
      time: time.trim(),
      location: location.trim() || (eventType === 'SCHOOL' ? 'Campus' : 'Shift'),
      type: modalMode === 'commitment' ? 'PERSONAL' : eventType,
    });

    setTitle('');
    setTime('');
    setLocation('');
    setShowModal(false);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-title text-base tracking-[2px] text-[#923C45] uppercase m-0">
            JULY 2026
          </h2>
          <span className="font-tagline text-[#A8B58A] text-base">
            week 31 · steady & intentional
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {DAYS.map((day) => (
            <div
              key={day.short}
              className={`py-3 rounded-2xl border transition-all ${
                day.isToday
                  ? 'bg-[#B46A72] text-white border-[#923C45] shadow-xs'
                  : 'bg-[#FAF4EC] text-[#4A2529] border-[#F7C8D3]'
              }`}
            >
              <span className="font-title text-[10px] tracking-[1.5px] block">
                {day.short}
              </span>
              <span className="font-tan text-lg block mt-0.5">{day.date}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FADCE3] rounded-3xl p-4 text-center border border-[#F7C8D3]">
              <span className="font-tan text-2xl text-[#923C45] block">9</span>
              <span className="font-title text-[10px] tracking-[1.5px] text-[#4A2529]">
                07 / 23
              </span>
            </div>
            <div className="bg-[#B46A72] text-white rounded-3xl p-4 text-center">
              <span className="font-tan text-2xl block">30</span>
              <span className="font-title text-[10px] tracking-[1.5px]">
                THURSDAY
              </span>
            </div>
          </div>

          <div className="bg-[#A8B58A] text-white rounded-3xl p-4 flex items-center justify-between">
            <div>
              <span className="font-title text-[11px] tracking-[1.5px] block">
                WEEKLY GOAL
              </span>
              <span className="font-body text-xs text-white/90">
                On track for finals week
              </span>
            </div>
            <span className="font-tan text-2xl">{progressPercent}%</span>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => openModal('commitment')}
              className="btn-hs-primary w-full rounded-full cursor-pointer text-xs"
            >
              + ADD COMMITMENTS
            </button>
            <button
              type="button"
              onClick={() => openModal('schedule')}
              className="btn-hs-outline w-full rounded-full cursor-pointer text-xs"
            >
              + ADD SCHEDULES
            </button>
          </div>

          <div className="bg-white rounded-3xl p-4 border-2 border-[#F7C8D3]">
            <h3 className="font-title text-xs tracking-[2px] text-[#923C45] uppercase mb-1.5">
              FREE TIME TODAY
            </h3>
            <p className="font-body text-xs text-[#4A2529] m-0">
              <strong>1:00 PM – 4:30 PM</strong> (3.5 hrs open between classes & shift)
            </p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <div className="bg-[#F7C8D3] rounded-3xl p-4 border border-[#B46A72]/25 flex items-center justify-between">
            <div>
              <span className="font-title text-[10px] tracking-[2px] text-[#923C45] uppercase">
                UP NEXT
              </span>
              <p className="font-title text-sm text-[#4A2529] m-0">
                USERDES — ROOM 318
              </p>
            </div>
            <span className="font-body text-xs font-semibold text-[#923C45] bg-white px-3 py-1 rounded-full">
              9:30 AM – 11:00 AM
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3]">
            <h3 className="font-title text-sm tracking-[2px] text-[#923C45] uppercase mb-3">
              TODAY'S SCHEDULE
            </h3>

            <div className="space-y-2.5">
              {scheduleEvents.map((ev) => {
                const badgeStyle =
                  ev.type === 'WORK'
                    ? 'bg-[#A9B8C6]/35 text-[#4A2529]'
                    : ev.type === 'PERSONAL'
                    ? 'bg-[#A8B58A]/30 text-[#4A2529]'
                    : 'bg-[#FADCE3] text-[#923C45]';

                return (
                  <div
                    key={ev.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl bg-[#FAF4EC] border border-[#F7C8D3]"
                  >
                    <div>
                      <span
                        className={`font-title text-[10px] tracking-[1.5px] px-2.5 py-0.5 rounded-full uppercase ${badgeStyle}`}
                      >
                        {ev.type}
                      </span>
                      <p className="font-title text-sm text-[#4A2529] mt-1 mb-0">
                        {ev.title}
                      </p>
                      <span className="font-body text-xs text-[#4A2529]/75">
                        {ev.location}
                      </span>
                    </div>
                    <span className="font-body text-xs font-semibold text-[#923C45] mt-2 sm:mt-0">
                      {ev.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowModal(false)}
            className="fixed inset-0 bg-[#4A2529]/35"
          />
          <form
            onSubmit={handleCreateEvent}
            className="relative z-10 w-full max-w-md bg-[#F5EFE4] rounded-3xl p-6 border-2 border-[#B46A72] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-title text-sm tracking-[2px] text-[#923C45] uppercase m-0">
                {modalMode === 'commitment' ? 'ADD COMMITMENT' : 'ADD SCHEDULE'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="bg-transparent border-0 text-[#4A2529] cursor-pointer"
              >
                ✕
              </button>
            </div>

            {modalMode === 'schedule' && (
              <div className="flex gap-2">
                {['SCHOOL', 'WORK'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setEventType(tab)}
                    className={`flex-1 py-2 rounded-full font-title text-xs tracking-[1.5px] cursor-pointer ${
                      eventType === tab
                        ? 'bg-[#B46A72] text-white border-0'
                        : 'bg-[#FADCE3] text-[#923C45] border-0'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}

            <input
              type="text"
              placeholder="Title (e.g. Study Group / Shift)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="auth-input w-full rounded-full box-border"
            />
            <input
              type="text"
              placeholder="Time (e.g. 2:00 PM - 3:30 PM)"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="auth-input w-full rounded-full box-border"
            />
            <input
              type="text"
              placeholder="Room or Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="auth-input w-full rounded-full box-border"
            />

            <button
              type="submit"
              className="btn-hs-primary w-full rounded-full cursor-pointer"
            >
              SAVE TO SCHEDULE
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

export default WeekSection;