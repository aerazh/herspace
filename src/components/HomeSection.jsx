import React from 'react';

function HomeSection({ tasks, stories, discussions, setActiveTab }) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const topPriorities = tasks.filter((t) => !t.completed).slice(0, 3);
  const featuredStory = stories[0];
  const spotlightPost = discussions[0];

  return (
    <section className="max-w-5xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-[#B46A72] text-white rounded-3xl p-6 flex flex-col justify-between shadow-xs">
          <div>
            <p className="font-tagline text-[#FADCE3] text-lg m-0">
              Thursday, July 30
            </p>
            <h1 className="font-tan text-2xl sm:text-3xl tracking-wide mt-1 mb-2">
              Good Morning, Hannah!
            </h1>
            <p className="font-body text-xs sm:text-sm text-[#FAF4EC]/90 m-0">
              “You are capable of balancing ambition and softness at the exact same time.”
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => setActiveTab('tasks')}
              className="px-4 py-2 rounded-full bg-white text-[#923C45] font-title text-xs tracking-[1.5px] border-0 cursor-pointer hover:bg-[#FADCE3] transition-colors"
            >
              + ADD TASK
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('stories')}
              className="px-4 py-2 rounded-full bg-[#FADCE3] text-[#923C45] font-title text-xs tracking-[1.5px] border-0 cursor-pointer hover:bg-white transition-colors"
            >
              WRITE STORIES
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('community')}
              className="px-4 py-2 rounded-full bg-[#923C45] text-white font-title text-xs tracking-[1.5px] border-0 cursor-pointer hover:opacity-90 transition-opacity"
            >
              ASK HER
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#A8B58A] text-white rounded-3xl p-5 flex items-center justify-between">
            <div>
              <p className="font-title text-xs tracking-[2px] uppercase m-0">
                WEEKLY PROGRESS
              </p>
              <p className="font-body text-2xl font-bold mt-1 mb-0">
                {completedCount}/{tasks.length} Tasks
              </p>
              <span className="font-body text-xs text-white/90">
                Keep up your momentum
              </span>
            </div>

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: `conic-gradient(#FFFFFF ${progressPercent}%, rgba(255,255,255,0.28) 0)`,
              }}
            >
              <div className="w-12 h-12 rounded-full bg-[#A8B58A] flex items-center justify-center font-title text-xs">
                {progressPercent}%
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('week')}
            className="w-full text-left bg-[#F7C8D3] hover:bg-[#FADCE3] transition-colors rounded-3xl p-4 border-2 border-[#B46A72]/20 cursor-pointer"
          >
            <span className="font-title text-[10px] tracking-[2px] text-[#923C45] uppercase block">
              NEXT CLASS
            </span>
            <p className="font-title text-sm tracking-[1px] text-[#4A2529] mt-0.5 mb-0">
              USERDES — ROOM 318
            </p>
            <span className="font-body text-xs text-[#923C45]">
              Today, 9:30 AM →
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-title text-sm tracking-[2px] text-[#923C45] uppercase m-0">
              THIS WEEK
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('week')}
              className="font-title text-[11px] tracking-[1px] text-[#B46A72] bg-transparent border-0 cursor-pointer hover:underline"
            >
              VIEW WEEK →
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 font-body text-xs">
            <div className="p-3 rounded-2xl bg-[#FAF4EC]">
              <span className="text-[#923C45] font-semibold block">
                {tasks.filter((t) => !t.completed).length} Tasks Due
              </span>
              <span className="text-[#4A2529]/75">Across School & Work</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF4EC]">
              <span className="text-[#923C45] font-semibold block">15 Hours Free</span>
              <span className="text-[#4A2529]/75">Open focus windows</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF4EC]">
              <span className="text-[#923C45] font-semibold block">Best Study Block</span>
              <span className="text-[#4A2529]/75">Thu 1:00 PM – 4:00 PM</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF4EC]">
              <span className="text-[#923C45] font-semibold block">Next Deadline</span>
              <span className="text-[#4A2529]/75">USERDES Prototype</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-title text-sm tracking-[2px] text-[#923C45] uppercase m-0">
              TODAY'S PRIORITIES
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('tasks')}
              className="font-title text-[11px] tracking-[1px] text-[#B46A72] bg-transparent border-0 cursor-pointer hover:underline"
            >
              ALL TASKS →
            </button>
          </div>
          {topPriorities.length === 0 ? (
            <p className="font-body text-xs text-[#A8B58A]">
              All tasks completed for today!
            </p>
          ) : (
            <ul className="space-y-2 list-none pl-0 m-0">
              {topPriorities.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between p-2.5 rounded-2xl bg-[#FADCE3]/40 text-xs"
                >
                  <span className="font-body text-[#4A2529]">{task.title}</span>
                  <span className="font-title text-[10px] tracking-[1px] px-2 py-0.5 rounded-full bg-white text-[#923C45]">
                    {task.category}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {spotlightPost && (
          <div className="bg-[#FADCE3]/55 rounded-3xl p-5 border-2 border-[#F7C8D3] flex flex-col justify-between">
            <div>
              <span className="font-title text-[10px] tracking-[2px] text-[#923C45] uppercase">
                COMMUNITY SPOTLIGHT
              </span>
              <h3 className="font-body text-sm font-bold text-[#4A2529] mt-1 mb-1.5">
                {spotlightPost.title}
              </h3>
              <p className="font-body text-xs text-[#4A2529]/80 line-clamp-2 m-0">
                {spotlightPost.content}
              </p>
            </div>
            <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#B46A72]/15">
              <span className="font-body text-xs text-[#923C45]">
                Posted by {spotlightPost.author}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('community')}
                className="font-title text-[11px] tracking-[1.5px] text-[#923C45] bg-white px-3 py-1 rounded-full border-0 cursor-pointer hover:bg-[#B46A72] hover:text-white transition-colors"
              >
                {spotlightPost.replies.length} REPLIES →
              </button>
            </div>
          </div>
        )}

        {featuredStory && (
          <div className="bg-[#A8B58A]/20 rounded-3xl p-5 border-2 border-[#A8B58A] flex flex-col justify-between">
            <div>
              <span className="font-title text-[10px] tracking-[2px] text-[#4A2529] uppercase">
                RECOMMENDED STORY
              </span>
              <h3 className="font-tan text-lg text-[#923C45] mt-1 mb-1">
                {featuredStory.title}
              </h3>
              <p className="font-body text-xs text-[#4A2529]/80 line-clamp-2 m-0">
                {featuredStory.excerpt}
              </p>
            </div>
            <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#A8B58A]/30">
              <span className="font-body text-xs text-[#4A2529]">
                By {featuredStory.author} · {featuredStory.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('stories')}
                className="font-title text-[11px] tracking-[1.5px] text-white bg-[#A8B58A] px-3.5 py-1 rounded-full border-0 cursor-pointer hover:opacity-90"
              >
                READ STORY →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HomeSection;