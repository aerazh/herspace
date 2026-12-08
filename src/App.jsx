import { useState } from 'react';
import Header from './components/Header';
import BottomNavbar from './components/BottomNavBar';
import TasksSection from './components/TasksSection';
import StoriesSection from './components/StoriesSection';

function App() {
  // Navigation Tab State ('home' | 'week' | 'community' | 'tasks' | 'stories')
  const [activeTab, setActiveTab] = useState('home');

  // Interactive Mood Selector State on Home Dashboard
  const [selectedMood, setSelectedMood] = useState('Calm & Focused');

  // Shared Tasks Array of Objects (Rendered dynamically via .map())
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Submit Research Paper',
      category: 'SCHOOL',
      dueDate: 'Tomorrow',
      completed: false,
    },
    {
      id: 2,
      title: 'USERDES React & Tailwind Rebuild',
      category: 'SCHOOL',
      dueDate: 'Dec 10, 2026',
      completed: false,
    },
    {
      id: 3,
      title: 'Cafe Afternoon Shift',
      category: 'WORK',
      dueDate: 'Friday',
      completed: false,
    },
    {
      id: 4,
      title: 'Transfer Savings Deposit',
      category: 'FINANCE',
      dueDate: 'Dec 15, 2026',
      completed: true,
    },
    {
      id: 5,
      title: 'Evening Journal & Skincare',
      category: 'PERSONAL',
      dueDate: 'Tonight 9PM',
      completed: false,
    },
    {
      id: 6,
      title: '30-Minute Pilates & Vitamins',
      category: 'HEALTH',
      dueDate: 'Today 8PM',
      completed: false,
    },
  ]);

  // Shared Stories Array of Objects (Rendered dynamically via .map())
  const [stories, setStories] = useState([
    {
      id: 101,
      author: 'Flare Hennessy',
      timeAgo: '19h',
      readTime: '6 min read . Jul 24',
      category: 'Education',
      title: "SEEK ATHENA'S SHARP STRATEGY, NOT ARES' BRUTE FORCE",
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80',
      content:
        'When faced with conflict, chaos, or an unfair room, our first instinct is often to match the noise around us.\n\nAthena reminds us that true power rarely needs to shout. Observe before speaking, set clear boundaries, and move with quiet precision.',
      bookmarked: true,
      liked: false,
    },
    {
      id: 102,
      author: 'Ali Hazewood',
      timeAgo: '23h',
      readTime: '7 min read . Jul 23',
      category: 'Work',
      title: 'LIKE ICARUS, WE FLY HIGH- BUT WAX WINGS MELT NEAR THE SUN',
      image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=400&q=80',
      content:
        'There is a certain pride in being the woman who can do it all—balancing classes, deadlines, work shifts, and expectations without ever slowing down.\n\nThe lesson was never to stop flying. It is to remember that rest is not weakness.',
      bookmarked: false,
      liked: true,
    },
    {
      id: 103,
      author: 'Abby Jimenez',
      timeAgo: '2d',
      readTime: '5 min read . Jul 21',
      category: 'Love',
      title: 'WE ARE ALL ORPHEUS, LOOKING BACK AND CHASING SHADOWS',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
      content:
        'Sometimes the hardest part of moving forward is trusting that what is behind you is meant to stay there.\n\nHealing begins the moment you choose the sunlight in front of you over the shadows behind you.',
      bookmarked: false,
      liked: false,
    },
  ]);

  // Community Discussions Array of Objects
  const [posts, setPosts] = useState([
    {
      id: 201,
      user: 'Clara M.',
      tag: 'Study Tips',
      message: 'How do you guys balance final week projects without burning out?',
      likes: 14,
    },
    {
      id: 202,
      user: 'Sofia R.',
      tag: 'Wellness',
      message: 'Reminder to drink water and stretch your shoulders while coding!',
      likes: 22,
    },
  ]);
  const [newPostText, setNewPostText] = useState('');

  // Task Handlers (Lifted State Up)
  function handleAddTask(newTask) {
    setTasks([newTask, ...tasks]);
  }

  function handleToggleComplete(taskId) {
    const updatedTasks = tasks.map(function (t) {
      if (t.id === taskId) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(updatedTasks);
  }

  function handleDeleteTask(taskId) {
    const remainingTasks = tasks.filter(function (t) {
      return t.id !== taskId;
    });
    setTasks(remainingTasks);
  }

  // Story Handlers (Lifted State Up)
  function handleToggleBookmark(storyId) {
    const updatedStories = stories.map(function (s) {
      if (s.id === storyId) {
        return { ...s, bookmarked: !s.bookmarked };
      }
      return s;
    });
    setStories(updatedStories);
  }

  function handleToggleLike(storyId) {
    const updatedStories = stories.map(function (s) {
      if (s.id === storyId) {
        return { ...s, liked: !s.liked };
      }
      return s;
    });
    setStories(updatedStories);
  }

  function handlePublishStory(newStory) {
    setStories([newStory, ...stories]);
  }

  // Community Post Handler
  function handleAddCommunityPost(e) {
    e.preventDefault();
    if (newPostText.trim() === '') return;

    const newPost = {
      id: Date.now(),
      user: 'Hannah (You)',
      tag: 'Daily Check-In',
      message: newPostText,
      likes: 1,
    };
    setPosts([newPost, ...posts]);
    setNewPostText('');
  }

  const completedCount = tasks.filter(function (t) {
    return t.completed === true;
  }).length;

  return (
    <div className="min-h-screen bg-[#FAF4EC] pb-28">
      {/* Mobile-First Centered Container (max-width: 500px) */}
      <div className="max-w-[500px] mx-auto px-4">
        {/* Reusable Top Header + Offcanvas Menu */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* TAB 1: HOME DASHBOARD */}
        {activeTab === 'home' ? (
          <div>
            {/* Welcome Banner */}
            <div className="bg-[#F7C8D3] rounded-[28px] p-5 mb-4 shadow-[7px_7px_0px_#C9969B]">
              <div className="font-script text-xl text-[#923C45] mb-1">
                Welcome back, Hannah!
              </div>
              <p className="text-xs text-[#222] mb-3">
                You have completed <strong>{completedCount}</strong> out of{' '}
                <strong>{tasks.length}</strong> tasks today.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('tasks')}
                className="px-4 py-2 rounded-full bg-[#B46A72] text-white font-title text-[9px] tracking-[2px] cursor-pointer"
              >
                VIEW MY TASKS {'>'}
              </button>
            </div>

            {/* Interactive Mood Check-In */}
            <div className="bg-white rounded-[26px] p-4 mb-4 border border-[#F7C8D3] shadow-[7px_7px_0px_#C9969B]">
              <div className="font-title text-[10px] tracking-[2.5px] text-[#923C45] mb-2">
                TODAY'S MOOD : {selectedMood}
              </div>
              <div className="flex flex-wrap gap-2">
                {['Calm & Focused', 'Energized', 'Need Rest', 'Grateful'].map(function (mood) {
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setSelectedMood(mood)}
                      className={`px-3 py-1.5 rounded-full text-[10px] cursor-pointer ${
                        selectedMood === mood
                          ? 'bg-[#A8B58A] text-white font-semibold'
                          : 'bg-[#FAF4EC] text-[#923C45] border border-[#F7C8D3]'
                      }`}
                    >
                      {mood}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Priority Tasks Preview */}
            <div className="bg-[#F2E2E4] rounded-[28px] p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="font-title text-[10px] tracking-[2.5px] text-[#923C45]">
                  PRIORITY FOCUS
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('tasks')}
                  className="font-title text-[9px] text-[#B46A72] underline cursor-pointer"
                >
                  SEE ALL
                </button>
              </div>

              {tasks.slice(0, 3).map(function (t) {
                return (
                  <div
                    key={t.id}
                    className="bg-white rounded-full px-4 py-2 mb-2 flex justify-between items-center text-xs"
                  >
                    <span>✿ {t.title}</span>
                    <span className="text-[9px] font-title text-[#B46A72]">{t.category}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* TAB 2: WEEK DASHBOARD */}
        {activeTab === 'week' ? (
          <div className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm">
            <div className="bg-white rounded-full py-2 text-center font-title text-xs tracking-[3px] text-[#923C45] mb-4">
              WEEKLY PLANNER
            </div>

            {[
              { day: 'MONDAY', focus: 'Web Programming Lecture & Lab' },
              { day: 'TUESDAY', focus: 'USERDES React Wireframe Build' },
              { day: 'WEDNESDAY', focus: 'Part-Time Cafe Shift (2PM - 7PM)' },
              { day: 'THURSDAY', focus: 'Database Systems Review' },
              { day: 'FRIDAY', focus: 'Weekly Budgeting & Room Reset' },
            ].map(function (item) {
              return (
                <div
                  key={item.day}
                  className="bg-white rounded-2xl p-3 mb-2.5 border border-[#F7C8D3] flex justify-between items-center"
                >
                  <span className="px-3 py-1 rounded-full bg-[#A8B58A] text-white font-title text-[9px] tracking-[2px]">
                    {item.day}
                  </span>
                  <span className="text-xs text-[#222]">{item.focus}</span>
                </div>
              );
            })}
          </div>
        ) : null}

        {/* TAB 3: COMMUNITY DASHBOARD */}
        {activeTab === 'community' ? (
          <div className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm">
            <div className="bg-white rounded-full py-2 text-center font-title text-xs tracking-[3px] text-[#923C45] mb-3">
              HER COMMUNITY
            </div>

            <form onSubmit={handleAddCommunityPost} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder="Share a thought with the community..."
                className="flex-1 rounded-full bg-white px-4 py-2 text-xs border border-[#F7C8D3] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-[#B46A72] text-white font-title text-[9px] tracking-[2px] cursor-pointer"
              >
                POST
              </button>
            </form>

            {posts.map(function (post) {
              return (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl p-3.5 mb-3 border border-[#F7C8D3]"
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-semibold text-[#923C45]">{post.user}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7C8D3] text-[#923C45] text-[9px]">
                      {post.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#222] mb-2">{post.message}</p>
                  <div className="text-[10px] text-[#B46A72]">♥ {post.likes} Hearts</div>
                </div>
              );
            })}
          </div>
        ) : null}

        {/* TAB 4: TASKS DASHBOARD */}
        {activeTab === 'tasks' ? (
          <TasksSection
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
          />
        ) : null}

        {/* TAB 5: STORIES DASHBOARD */}
        {activeTab === 'stories' ? (
          <StoriesSection
            stories={stories}
            onToggleBookmark={handleToggleBookmark}
            onToggleLike={handleToggleLike}
            onPublishStory={handlePublishStory}
          />
        ) : null}
      </div>

      {/* Persistent Fixed Bottom Navbar */}
      <BottomNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;