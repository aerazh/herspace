import React from 'react';

function HomeSection({ tasks, setActiveTab }) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const dueCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="home-wrapper px-4">
      {/* GREETING PILL */}
      <div
        className="rounded-full text-center py-2.5 px-4 mb-3 shadow-sm"
        style={{ backgroundColor: '#B46A72' }}
      >
        <div className="greeting-script-border">Good Morning, Hannah !</div>
        <div className="font-body text-white" style={{ fontSize: '12px', letterSpacing: '1px' }}>
          One step at a time, you've got this.
        </div>
      </div>

      {/* WEEKLY PROGRESS SAGE PILL */}
      <div
        className="p-3 mb-3 shadow-sm flex items-center justify-between gap-3 rounded-full"
        style={{ backgroundColor: '#A8B58A' }}
      >
        <div
          className="home-ring-outer"
          style={{
            background: `conic-gradient(#F7C8D3 0% ${progressPercent}%, rgba(255, 255, 255, 0.3) ${progressPercent}% 100%)`,
          }}
        >
          <div className="home-ring-gap">
            <div className="home-ring-center">{progressPercent}%</div>
          </div>
        </div>

        <div className="flex-1 text-center">
          <div
            className="font-title text-white mb-1"
            style={{ fontSize: '10px', letterSpacing: '3px' }}
          >
            WEEKLY PROGRESS
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="tan-outline-pink" style={{ fontSize: '2.1rem', lineHeight: 1 }}>
              {completedCount} / {tasks.length}
            </span>
            <span
              className="font-title text-white text-left"
              style={{ fontSize: '9px', letterSpacing: '1.5px', lineHeight: 1.3 }}
            >
              TASK
              <br />
              COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* NEXT CLASS BLUSH PILL */}
      <button
        type="button"
        onClick={() => setActiveTab('week')}
        className="w-full border-0 flex items-center justify-between rounded-full px-3 py-2 mb-3 shadow-sm cursor-pointer"
        style={{ backgroundColor: '#F7C8D3' }}
      >
        <div className="flex items-center gap-2 text-left">
          <span
            className="rounded-full flex items-center justify-center shrink-0"
            style={{
              width: '42px',
              height: '42px',
              backgroundColor: '#B46A72',
              color: 'white',
              fontSize: '1.2rem',
            }}
          >
            <i className="bi bi-calendar-week" />
          </span>
          <div>
            <div className="font-title text-white" style={{ fontSize: '9px', letterSpacing: '2px' }}>
              NEXT CLASS
            </div>
            <div className="font-mont text-[10px] font-bold text-white">
              Today, 9:30AM
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-center">
            <div
              className="tan-outline-mauve"
              style={{
                fontFamily: "'Daydream', cursive",
                fontSize: '1.35rem',
                letterSpacing: '2px',
                lineHeight: 1,
              }}
            >
              USERDES
            </div>
            <div
              className="font-mont text-[8px] font-bold text-white"
              style={{ letterSpacing: '2px' }}
            >
              ROOM 318
            </div>
          </div>
          <span
            className="rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              width: '22px',
              height: '22px',
              backgroundColor: '#B46A72',
              color: 'white',
            }}
          >
            {'>'}
          </span>
        </div>
      </button>

      {/* 3 QUICK ACTION PILLS */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab('tasks')}
          className="quick-action-pill shadow-sm cursor-pointer"
        >
          <i className="bi bi-journal-heart" style={{ fontSize: '1.1rem', color: '#B46A72' }} />
          <span
            className="font-title text-white text-center"
            style={{ fontSize: '7.5px', lineHeight: 1.15, letterSpacing: '1px' }}
          >
            ADD
            <br />
            TASK
          </span>
          <span
            className="rounded-full px-1.5 py-0.5 text-white font-bold"
            style={{ backgroundColor: '#B46A72', fontSize: '8px' }}
          >
            +
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('stories')}
          className="quick-action-pill shadow-sm cursor-pointer"
        >
          <i className="bi bi-pencil-square" style={{ fontSize: '1.1rem', color: '#B46A72' }} />
          <span
            className="font-title text-white text-center"
            style={{ fontSize: '7.5px', lineHeight: 1.15, letterSpacing: '1px' }}
          >
            WRITE
            <br />
            STORIES
          </span>
          <span
            className="rounded-full px-1.5 py-0.5 text-white font-bold"
            style={{ backgroundColor: '#B46A72', fontSize: '8px' }}
          >
            +
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('community')}
          className="quick-action-pill shadow-sm cursor-pointer"
        >
          <span className="font-bold" style={{ fontSize: '1rem', color: '#B46A72' }}>
            ??
          </span>
          <span
            className="font-title text-white text-center"
            style={{ fontSize: '7.5px', lineHeight: 1.15, letterSpacing: '1px' }}
          >
            ASK
            <br />
            HER
          </span>
          <span
            className="rounded-full px-1.5 py-0.5 text-white font-bold"
            style={{ backgroundColor: '#B46A72', fontSize: '8px' }}
          >
            +
          </span>
        </button>
      </div>

      {/* LAYERED BIG BENTO CARD */}
      <div className="big-bento-card ml-5">
        <div className="grid grid-cols-2 gap-4">
          {/* QUADRANT 1: this Week */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <i className="bi bi-calendar-heart" style={{ fontSize: '1.3rem', color: '#B46A72' }} />
              <span className="script-section-title">this Week</span>
            </div>

            <div
              className="flex items-center gap-2 pb-1 mb-2"
              style={{ borderBottom: '1px solid #FADCE3' }}
            >
              <i className="bi bi-flower3" style={{ color: '#B46A72', fontSize: '11px' }} />
              <span className="font-mont font-bold text-[11px]" style={{ color: '#923C45' }}>
                {dueCount}
              </span>
              <span className="font-title text-[7.5px] text-[#222]">TASKS DUE</span>
            </div>

            <div
              className="flex items-center gap-2 pb-1 mb-2"
              style={{ borderBottom: '1px solid #FADCE3' }}
            >
              <i className="bi bi-flower3" style={{ color: '#B46A72', fontSize: '11px' }} />
              <span className="font-mont font-bold text-[11px]" style={{ color: '#923C45' }}>
                15
              </span>
              <span className="font-title text-[7.5px] text-[#222]">HOURS FREE TIME</span>
            </div>

            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-title text-[7px] text-[#222]">BEST STUDY BLOCK</div>
                <div className="font-mont text-[7.5px] font-bold text-[#222]">
                  WEDNESDAY 2PM–5PM
                </div>
              </div>
              <i className="bi bi-clock-history" style={{ fontSize: '1.2rem', color: '#B46A72' }} />
            </div>

            <div
              className="rounded-full px-2 py-1 flex items-center gap-1"
              style={{ backgroundColor: '#F7C8D3' }}
            >
              <i className="bi bi-exclamation-lg" style={{ fontSize: '1rem', color: '#B46A72' }} />
              <div>
                <div className="font-title text-[6.5px] text-[#222]">NEXT DEADLINE:</div>
                <div className="font-title text-[6.5px] text-[#222]">
                  RESEARCH PAPER ( TOMORROW )
                </div>
              </div>
            </div>
          </div>

          {/* QUADRANT 2: Community Spotlight */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 mb-2">
                <i className="bi bi-flower1" style={{ fontSize: '1.3rem', color: '#B46A72' }} />
                <span className="script-section-title">Community Spotlight</span>
              </div>

              <div
                className="p-2 rounded-xl mb-2"
                style={{ backgroundColor: '#FAF8F8', border: '1px solid #EEE' }}
              >
                <div className="flex flex-wrap gap-1 mb-1">
                  <span className="px-1.5 py-0.5 rounded bg-white text-[#222] border text-[6px] font-mont">
                    Education
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-white text-[#222] border text-[6px] font-mont">
                    Students
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-white text-[#222] border text-[6px] font-mont">
                    Tips
                  </span>
                </div>
                <div className="font-mont text-[8.5px] font-bold text-[#222] leading-snug">
                  What are some good tips for studying during the exam week?
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setActiveTab('community')}
                className="font-title bg-transparent border-0 inline-flex items-center gap-1 cursor-pointer underline"
                style={{ fontSize: '8.5px', letterSpacing: '2px', color: '#E28FA2' }}
              >
                47 REPLIES{' '}
                <span
                  className="rounded-full px-1.5 text-white"
                  style={{ backgroundColor: '#B46A72', fontSize: '7px' }}
                >
                  {'>'}
                </span>
              </button>
            </div>
          </div>

          {/* QUADRANT 3: Today's Priorities */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <i className="bi bi-clipboard-check" style={{ fontSize: '1.3rem', color: '#B46A72' }} />
              <span className="script-section-title">Today's Priorities</span>
            </div>

            {['Submit Research Paper', 'Attend Work Shift', 'Review Chapters 3 - 5'].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 pb-1 mb-2"
                style={{ borderBottom: '1px solid #FADCE3' }}
              >
                <i className="bi bi-flower3" style={{ color: '#B46A72', fontSize: '10px' }} />
                <span className="font-mont text-[8px] font-bold text-[#222]">{item}</span>
              </div>
            ))}

            <div
              className="rounded-full px-2 py-1 flex items-center gap-1"
              style={{ backgroundColor: '#F7C8D3' }}
            >
              <i className="bi bi-exclamation-lg" style={{ fontSize: '1rem', color: '#B46A72' }} />
              <div>
                <div className="font-title text-[6.5px] text-[#222]">RECURRING TASK:</div>
                <div className="font-title text-[6.5px] text-[#222]">DRINK MEDICINE ( 8PM )</div>
              </div>
            </div>
          </div>

          {/* QUADRANT 4: Recommended Story */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 mb-2">
                <img
                  src="/stories.png"
                  alt="Story"
                  style={{ width: '26px', height: '26px', objectFit: 'contain' }}
                />
                <span className="script-section-title">Recommended Story</span>
              </div>

              <div
                className="p-2 rounded-xl mb-2"
                style={{ backgroundColor: '#FAF8F8', border: '1px solid #EEE' }}
              >
                <div className="font-mont text-[6.5px] text-[#777] mb-0.5">
                  College {">"} Blog {">"} Balance
                </div>
                <div className="font-mont text-[9px] font-bold text-[#222] leading-tight mb-1">
                  Balancing school, jobs and a social life
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#B46A72] text-white flex items-center justify-center text-[6px] font-bold">
                    N
                  </span>
                  <span className="font-mont text-[6.5px] text-[#555]">
                    4 min read · Jan 25, 2026
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setActiveTab('stories')}
                className="font-title bg-transparent border-0 inline-flex items-center gap-1 cursor-pointer underline"
                style={{ fontSize: '8.5px', letterSpacing: '2px', color: '#E28FA2' }}
              >
                READ STORY{' '}
                <span
                  className="rounded-full px-1.5 text-white"
                  style={{ backgroundColor: '#B46A72', fontSize: '7px' }}
                >
                  {'>'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeSection;