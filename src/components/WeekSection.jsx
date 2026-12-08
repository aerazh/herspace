import React, { useState } from 'react';

function WeekSection({ scheduleEvents, onAddScheduleEvent, setActiveTab }) {
  const [showCommitModal, setShowCommitModal] = useState(false);
  const [showSchedModal, setShowSchedModal] = useState(false);
  const [schedTab, setSchedTab] = useState('SCHOOL');
  const [commitText, setCommitText] = useState('');
  const [commitTime, setCommitTime] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  const handleAddCommitment = (e) => {
    e.preventDefault();
    if (!commitText.trim()) return;

    onAddScheduleEvent({
      id: Date.now(),
      title: commitText.trim().toUpperCase(),
      time: commitTime.trim() || '12:00PM - 1:00PM',
      location: 'Commitment',
      type: 'PERSONAL',
    });

    setCommitText('');
    setCommitTime('');
    setShowCommitModal(false);
  };

  return (
    <div className="my-container px-4">
      {/* CALENDAR TIMETABLE GRID BOX */}
      <div className="calendar-box shadow-sm">
        <div className="calendar-top flex justify-between items-center">
          <span style={{ width: '45px' }} />
          <span style={{ fontFamily: "'TAN', serif", fontSize: '1.2rem', letterSpacing: '3px' }}>
            JULY 2026
          </span>
          <a
            href="#schedSection"
            className="no-underline font-mont text-[9px] font-bold text-[#222]"
          >
            TODAY{' '}
            <span
              className="rounded-full px-1.5 py-0.5 text-white"
              style={{ backgroundColor: '#A9686E' }}
            >
              {">"}
            </span>
          </a>
        </div>

        <div className="week-grid-table">
          <div className="grid-column" />

          <div className="grid-column">
            <div className="event-box" style={{ backgroundColor: '#A8B58A', top: '42px', height: '72px' }} />
            <div className="event-box" style={{ backgroundColor: '#F7C8D3', top: '142px', height: '55px' }} />
          </div>

          <div className="grid-column">
            <div className="event-box" style={{ backgroundColor: '#A9686E', top: '42px', height: '42px' }} />
            <div className="event-box" style={{ backgroundColor: '#A8B58A', top: '124px', height: '74px' }} />
          </div>

          <div className="grid-column">
            <div className="event-box" style={{ backgroundColor: '#F7C8D3', top: '42px', height: '105px' }} />
            <div className="event-box" style={{ backgroundColor: '#A9B8C6', top: '175px', height: '36px' }} />
          </div>

          <div className="thursday-highlight">
            <div className="event-box" style={{ backgroundColor: '#A9B8C6', top: '60px', height: '76px' }} />
            <div className="event-box" style={{ backgroundColor: '#A8B58A', top: '155px', height: '32px' }} />
          </div>

          <div className="grid-column">
            <div className="event-box" style={{ backgroundColor: '#A8B58A', top: '42px', height: '30px' }} />
            <div className="event-box" style={{ backgroundColor: '#F7C8D3', top: '92px', height: '105px' }} />
          </div>

          <div className="grid-column" />
        </div>
      </div>

      {/* 2-COLUMN SPLIT: 5 COLS LEFT / 7 COLS RIGHT */}
      <div className="grid grid-cols-12 gap-2.5">
        {/* LEFT 5 COLS */}
        <div className="col-span-5">
          {/* 9 (07/23) & 30 (THURSDAY) SQUARES */}
          <div className="grid grid-cols-2 gap-1 mb-2">
            <div
              className="flex items-center justify-center relative shadow-sm"
              style={{ backgroundColor: '#F7C8D3', height: '100px' }}
            >
              <span className="font-playfair text-5xl font-black text-[#111]">9</span>
              <span className="absolute bottom-1 left-1.5 font-mont text-[8px] font-bold">
                07 / 23
              </span>
            </div>

            <div
              className="flex items-center justify-center relative shadow-sm"
              style={{ backgroundColor: '#A8B58A', height: '100px' }}
            >
              <span className="font-playfair text-5xl font-black text-[#111]">30</span>
              <span className="font-title absolute bottom-1 right-1 text-[8px] text-white">
                THURSDAY
              </span>
            </div>
          </div>

          {/* 90% PROGRESS RING CARD */}
          <div
            className="p-3 mb-2 shadow-sm text-center"
            style={{ backgroundColor: '#A8B58A', borderRadius: '30px' }}
          >
            <div
              className="circle-percent"
              style={{
                background:
                  'conic-gradient(#F7C8D3 0% 90%, rgba(255,255,255,0.3) 90% 100%)',
              }}
            >
              <div className="circle-inner">
                <div className="circle-text">90%</div>
              </div>
            </div>
          </div>

          {/* WEEKLY PROGRESS MAUVE PILL */}
          <button
            type="button"
            onClick={() => setActiveTab && setActiveTab('tasks')}
            className="w-full border-0 text-center p-2 mb-2 rounded-full shadow-sm cursor-pointer"
            style={{ backgroundColor: '#A9686E', color: 'white' }}
          >
            <div className="font-title" style={{ fontSize: '8px', letterSpacing: '1px' }}>
              WEEKLY PROGRESS
            </div>
            <div className="flex justify-center items-center gap-1 mt-1">
              <span className="font-tan text-lg">9/10</span>
              <span
                className="font-title text-left"
                style={{ fontSize: '8px', lineHeight: 1.1 }}
              >
                TASK
                <br />
                COMPLETED
              </span>
            </div>
          </button>

          {/* ADD COMMITMENTS BUTTON */}
          <button
            type="button"
            onClick={() => setShowCommitModal(true)}
            className="w-full border-0 rounded-full flex justify-between items-center p-2 mb-2 shadow-sm cursor-pointer"
            style={{ backgroundColor: '#F7C8D3' }}
          >
            <i className="bi bi-calendar-plus" style={{ fontSize: '1.2rem', color: '#A9686E' }} />
            <span
              className="font-title text-white text-left"
              style={{ fontSize: '8px', lineHeight: 1.1 }}
            >
              ADD
              <br />
              COMMITMENTS
            </span>
            <span
              className="rounded-full px-1.5 py-0.5 text-white text-[9px] font-bold"
              style={{ backgroundColor: '#A9686E' }}
            >
              +
            </span>
          </button>

          {/* ADD SCHEDULES BUTTON */}
          <button
            type="button"
            onClick={() => setShowSchedModal(true)}
            className="w-full border-0 rounded-full flex justify-between items-center p-2 mb-2 shadow-sm cursor-pointer"
            style={{ backgroundColor: '#F7C8D3' }}
          >
            <i className="bi bi-calendar2-week" style={{ fontSize: '1.2rem', color: '#A9686E' }} />
            <span
              className="font-title text-white text-left"
              style={{ fontSize: '8px', lineHeight: 1.1 }}
            >
              ADD
              <br />
              SCHEDULES
            </span>
            <span
              className="rounded-full px-1.5 py-0.5 text-white text-[9px] font-bold"
              style={{ backgroundColor: '#A9686E' }}
            >
              +
            </span>
          </button>

          {/* FREE TIME TODAY CARD */}
          <div
            className="bg-white p-2 mt-2 ml-1"
            style={{ border: '1px solid #F7C8D3', boxShadow: '-7px 7px 0px #C7999E' }}
          >
            <div className="flex items-start gap-1">
              <i
                className="bi bi-exclamation-lg"
                style={{ fontSize: '1.8rem', color: '#A9686E', lineHeight: 1 }}
              />
              <div>
                <div className="font-title mb-1 text-[8px] text-[#222]">FREE TIME TODAY</div>
                <div className="font-mont text-[8.5px] font-bold text-[#222] leading-snug">
                  11:30AM - 1:30PM
                  <br />
                  3:30PM - 5:00PM
                  <br />
                  11:30PM ONWARDS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT 7 COLS */}
        <div className="col-span-7">
          {/* NEXT CLASS PILL */}
          <div
            className="rounded-full px-3 py-2 mb-2 shadow-sm flex justify-between items-center"
            style={{ backgroundColor: '#F7C8D3' }}
          >
            <div>
              <div className="font-title text-[8.5px] text-[#222]">NEXT CLASS:</div>
              <div className="font-mont text-[9px] font-bold text-[#222]">ROOM 318</div>
            </div>
            <div className="text-right">
              <div className="font-tan text-lg text-white leading-none">USERDES</div>
              <button
                type="button"
                onClick={() => setActiveTab && setActiveTab('tasks')}
                className="font-title bg-transparent border-0 p-0 text-[7.5px] text-[#222] cursor-pointer"
              >
                VIEW PENDING TASK{' '}
                <span
                  className="rounded-full px-1 text-white"
                  style={{ backgroundColor: '#A9686E' }}
                >
                  {">"}
                </span>
              </button>
            </div>
          </div>

          {/* TODAY'S SCHEDULE CARD */}
          <div className="shadow-sm mb-3" id="schedSection">
            <div className="bg-white text-center py-2">
              <div
                className="font-title"
                style={{ fontSize: '11px', letterSpacing: '2px', color: '#222' }}
              >
                TODAY'S SCHEDULE
              </div>
              <div className="font-mont text-[8.5px] font-bold text-[#222]">
                JULY 23 2026
              </div>
            </div>

            <div className="p-2 space-y-1.5" style={{ backgroundColor: '#F7C8D3' }}>
              {scheduleEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-full px-3 py-2 flex justify-between items-center"
                  style={{ backgroundColor: '#A8B58A' }}
                >
                  <span className="font-mont text-[9px] font-bold text-[#222]">
                    {ev.time}
                  </span>
                  <span className="font-title text-[8px] text-right text-[#222] leading-tight">
                    {ev.type === 'SCHOOL' ? `CLASS: ${ev.title}` : ev.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* THIS WEEK SUMMARY CARD */}
          <div
            className="bg-white p-3 mt-2 mr-1"
            style={{
              borderRadius: '34px',
              border: '1px solid #F7C8D3',
              boxShadow: '9px 9px 0px #DFC3C6',
            }}
          >
            <div className="text-center mb-2 flex items-center justify-center gap-1">
              <i className="bi bi-calendar-heart" style={{ fontSize: '1.3rem', color: '#B46A72' }} />
              <span style={{ fontFamily: "'Daydream', cursive", fontSize: '1.6rem', color: '#B46A72' }}>
                This Week
              </span>
            </div>

            <div
              className="flex items-center gap-2 pb-1 mb-2"
              style={{ borderBottom: '1px solid #FADCE3' }}
            >
              <i className="bi bi-flower3" style={{ color: '#B46A72' }} />
              <span className="font-mont font-bold text-xs" style={{ color: '#923C45' }}>
                2
              </span>
              <span className="font-title text-[8.5px]">TASKS DUE</span>
            </div>

            <div
              className="flex items-center gap-2 pb-1 mb-2"
              style={{ borderBottom: '1px solid #FADCE3' }}
            >
              <i className="bi bi-flower3" style={{ color: '#B46A72' }} />
              <span className="font-mont font-bold text-xs" style={{ color: '#923C45' }}>
                15
              </span>
              <span className="font-title text-[8.5px]">HOURS FREE TIME</span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <div>
                <div className="font-title text-[8px]">BEST STUDY BLOCK</div>
                <div className="font-mont text-[9px] font-bold">WEDNESDAY 2PM–5PM</div>
              </div>
              <i className="bi bi-clock-history" style={{ fontSize: '1.4rem', color: '#B46A72' }} />
            </div>

            <div
              className="rounded-full px-2 py-1 flex items-center gap-1"
              style={{ backgroundColor: '#F7C8D3' }}
            >
              <i className="bi bi-exclamation-lg" style={{ fontSize: '1.2rem', color: '#B46A72' }} />
              <div>
                <div className="font-title text-[7.5px]">NEXT DEADLINE:</div>
                <div className="font-title text-[8px]">RESEARCH PAPER ( TOMORROW )</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ADD COMMITMENTS MODAL */}
      {showCommitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowCommitModal(false)}
            className="fixed inset-0 bg-black/35"
          />
          <div className="relative z-10 w-full max-w-[380px] shadow overflow-hidden">
            <div className="bg-white py-3 text-center relative">
              <span
                className="font-title"
                style={{ fontSize: '13px', letterSpacing: '4px', color: '#B46A72' }}
              >
                ADD COMMITMENTS
              </span>
              <button
                type="button"
                onClick={() => setShowCommitModal(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-0 text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleAddCommitment}
              className="p-3"
              style={{ backgroundColor: '#F7C8D3' }}
            >
              <textarea
                rows={3}
                value={commitText}
                onChange={(e) => setCommitText(e.target.value)}
                placeholder="Write commitment..."
                className="w-full bg-transparent border-0 p-1 mb-3 text-xs text-[#222] focus:outline-none"
              />
              <div className="flex justify-between items-center pt-1">
                <div className="flex items-center gap-1">
                  <span
                    className="font-title"
                    style={{ fontSize: '10px', letterSpacing: '2px', color: '#222' }}
                  >
                    TIME:
                  </span>
                  <input
                    type="text"
                    value={commitTime}
                    onChange={(e) => setCommitTime(e.target.value)}
                    placeholder="00 : 00"
                    className="bg-transparent border-0 p-0 text-[11px] font-bold text-[#222] w-24 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full flex items-center justify-center border-0 cursor-pointer font-bold"
                  style={{
                    width: '30px',
                    height: '30px',
                    backgroundColor: '#B46A72',
                    color: 'white',
                  }}
                >
                  {">"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD SCHEDULE FILE UPLOAD MODAL */}
      {showSchedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowSchedModal(false)}
            className="fixed inset-0 bg-black/35"
          />
          <div className="relative z-10 w-full max-w-[380px] shadow overflow-hidden">
            <div className="bg-white py-3 px-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowSchedModal(false)}
                className="rounded-full p-0 flex items-center justify-center border-0 cursor-pointer text-xs font-bold"
                style={{
                  width: '28px',
                  height: '28px',
                  backgroundColor: '#B46A72',
                  color: 'white',
                }}
              >
                {">"}
              </button>
              <span
                className="font-title"
                style={{ fontSize: '13px', letterSpacing: '4px', color: '#B46A72' }}
              >
                ADD SCHEDULE
              </span>
              <span style={{ width: '28px' }} />
            </div>

            <div className="p-4" style={{ backgroundColor: '#F7C8D3', minHeight: '220px' }}>
              <div className="flex justify-around mb-6">
                {['SCHOOL', 'WORK'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSchedTab(tab)}
                    className={`sched-type-pill font-title cursor-pointer ${
                      schedTab === tab ? 'active' : ''
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="text-center pt-2">
                <label htmlFor="schedFileUpload" className="cursor-pointer">
                  <i
                    className="bi bi-upload block"
                    style={{ fontSize: '3.6rem', color: '#B46A72', lineHeight: 1.1 }}
                  />
                  <span
                    className="font-title"
                    style={{ fontSize: '11px', letterSpacing: '2px', color: '#222' }}
                  >
                    {uploadedFileName || `Upload ${schedTab} Schedule`}
                  </span>
                </label>
                <input
                  type="file"
                  id="schedFileUpload"
                  className="hidden"
                  accept=".pdf,image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setUploadedFileName(e.target.files[0].name);
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeekSection;