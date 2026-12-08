import React, { useState } from 'react';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import HomeSection from './components/HomeSection';
import WeekSection from './components/WeekSection';
import CommunitySection from './components/CommunitySection';
import TasksSection from './components/TasksSection';
import StoriesSection from './components/StoriesSection';
import { NotificationsView, ProfileSettingsView } from './components/SecondaryViews';

const INITIAL_TASKS = [
  { id: 1, title: 'RESEARCH', category: 'SCHOOL', dueDate: 'Tomorrow', completed: false },
  { id: 2, title: 'USERDES', category: 'SCHOOL', dueDate: null, completed: false },
  { id: 3, title: 'CAFE SHIFT', category: 'WORK', dueDate: null, completed: false },
  { id: 4, title: 'INVENTORY', category: 'WORK', dueDate: null, completed: true },
  { id: 5, title: 'PAY RENT', category: 'FINANCE', dueDate: 'Tomorrow', completed: false },
  { id: 6, title: 'BUDGET', category: 'FINANCE', dueDate: null, completed: true },
  { id: 7, title: 'RENEW ID', category: 'PERSONAL', dueDate: null, completed: true },
  { id: 8, title: 'JOURNAL', category: 'PERSONAL', dueDate: null, completed: true },
  { id: 9, title: 'LAUNDRY', category: 'HOME', dueDate: null, completed: true },
  { id: 10, title: 'VITAMINS', category: 'HEALTH', dueDate: '8PM', completed: true },
];

const INITIAL_SCHEDULE = [
  { id: 1, title: 'DISCRET', time: '7:30AM - 9:30AM', location: 'Room 204', type: 'SCHOOL' },
  { id: 2, title: 'USERDES', time: '9:30AM - 11:30AM', location: 'Room 318', type: 'SCHOOL' },
  { id: 3, title: 'QUAMET1', time: '1:30PM - 3:30 PM', location: 'Room 402', type: 'SCHOOL' },
  { id: 4, title: 'WORK NIGHT SHIFT', time: '5:00PM - 11:30PM', location: 'Main Branch', type: 'WORK' },
];

const INITIAL_STORIES = [
  {
    id: 1,
    title: "SEEK ATHENA'S SHARP STRATEGY, NOT ARES' BRUTE FORCE",
    topic: 'Education',
    author: 'Flare Hennessy',
    timeAgo: '19h',
    readTime: '5 min read . Jul 23',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80',
    content:
      'True strength is never loud. While Ares rushes headfirst into chaos, Athena pauses, observes the board, and moves with quiet precision.\n\nIn college, career, and life, clarity beats exhaustion every single time.',
    likes: 42,
    liked: false,
    saved: true,
  },
  {
    id: 2,
    title: 'LIKE ICARUS, WE FLY HIGH- BUT WAX WINGS MELT NEAR THE SUN',
    topic: 'Work',
    author: 'Ali Hazewood',
    timeAgo: '23h',
    readTime: '7 min read . Jul 23',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=600&q=80',
    content:
      "There is a certain pride in being the woman who can do it all.\n\nThe one balancing classes, deadlines, work shifts, relationships, and expectations without ever slowing down.\n\nFor a while, it feels empowering.\n\nPeople admire your discipline. They praise your resilience. You convince yourself that exhaustion is simply the price of success.\n\nBut burnout doesn't arrive all at once.\n\nIt appears quietly.\n\nIn unread messages. In sleepless nights. In losing joy for the things you once loved.\n\nLike Icarus, we keep flying higher—chasing dreams, opportunities, and achievements. Yet sometimes, in reaching for the sun, we forget that even strong wings have limits.\nThe lesson was never to stop flying.\nIt's to remember that rest is not weakness.\nYou do not have to earn your worth through exhaustion.\nDream boldly. Fly high.\nBut take care of your wings, too. 🌸",
    likes: 89,
    liked: true,
    saved: false,
  },
  {
    id: 3,
    title: 'WE ARE ALL ORPHEUS, LOOKING BACK AND CHASING SHADOWS',
    topic: 'Love',
    author: 'Abby Jimenez',
    timeAgo: '2d',
    readTime: '6 min read . Jul 21',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80',
    content:
      'Sometimes the hardest part of growth is trusting the path ahead without turning around to double-check what we already outgrew.\n\nKeep walking forward into the light.',
    likes: 64,
    liked: false,
    saved: false,
  },
];

const INITIAL_DISCUSSIONS = [
  {
    id: 1,
    author: 'anonymous',
    timeAgo: '1h',
    title: "What's one lesson every woman should learn before graduating?",
    content: "What's one lesson every woman should learn before graduating?",
    likes: 24,
    liked: false,
    replies: [
      { id: 101, author: 'Camille R.', timeAgo: '42m', text: 'Learn how to negotiate your starting salary and never apologize for asking questions!' },
      { id: 102, author: 'anonymous', timeAgo: '18m', text: "Build a small emergency fund even if it's just ₱200 a week. Peace of mind hits different." },
      { id: 103, author: 'Bianca M.', timeAgo: '5m', text: 'Protect your rest days as seriously as your deadlines.' },
    ],
  },
  {
    id: 2,
    author: 'anonymous',
    timeAgo: '3h',
    title: "I'm moving out for the first time, any tips?",
    content: "I'm moving out for the first time, any tips?",
    likes: 15,
    liked: false,
    replies: [],
  },
  {
    id: 3,
    author: 'anonymous',
    timeAgo: '3h',
    title: 'How do you balance work and college?',
    content: 'How do you balance work and college?',
    likes: 31,
    liked: true,
    replies: [],
  },
  {
    id: 4,
    author: 'anonymous',
    timeAgo: '4h',
    title: 'Best budget meal prep ideas for busy exam weeks?',
    content: 'Best budget meal prep ideas for busy exam weeks?',
    likes: 18,
    liked: false,
    replies: [],
  },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, category: 'COMMUNITY', message: 'Camille R. replied to your saved discussion.', time: '42m ago', unread: true },
  { id: 2, category: 'TASKS', message: 'Reminder: Research paper due tomorrow.', time: '1h ago', unread: true },
  { id: 3, category: 'STORIES', message: 'Ali Hazewood published a new story.', time: '23h ago', unread: false },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [scheduleEvents, setScheduleEvents] = useState(INITIAL_SCHEDULE);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [discussions, setDiscussions] = useState(INITIAL_DISCUSSIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const handleAddTask = (newTask) => setTasks((prev) => [newTask, ...prev]);
  const handleToggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const handleDeleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const handleAddScheduleEvent = (newEvent) =>
    setScheduleEvents((prev) => [...prev, newEvent]);

  const handleToggleStoryLike = (id) =>
    setStories((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, liked: !s.liked, likes: s.liked ? s.likes - 1 : s.likes + 1 } : s
      )
    );
  const handleToggleStorySave = (id) =>
    setStories((prev) => prev.map((s) => (s.id === id ? { ...s, saved: !s.saved } : s)));
  const handlePublishStory = (newStory) => setStories((prev) => [newStory, ...prev]);

  const handleAddDiscussion = (newPost) => setDiscussions((prev) => [newPost, ...prev]);
  const handleTogglePostLike = (id) =>
    setDiscussions((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, liked: !d.liked, likes: d.liked ? d.likes - 1 : d.likes + 1 } : d
      )
    );
  const handleAddReply = (postId, reply) =>
    setDiscussions((prev) =>
      prev.map((d) => (d.id === postId ? { ...d, replies: [...d.replies, reply] } : d))
    );

  const handleMarkAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen flex flex-col pt-3">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadCount={unreadCount}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeSection
            tasks={tasks}
            stories={stories}
            discussions={discussions}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'week' && (
          <WeekSection
            scheduleEvents={scheduleEvents}
            onAddScheduleEvent={handleAddScheduleEvent}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'community' && (
          <CommunitySection
            discussions={discussions}
            onAddDiscussion={handleAddDiscussion}
            onToggleLikePost={handleTogglePostLike}
            onAddReply={handleAddReply}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksSection
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'stories' && (
          <StoriesSection
            stories={stories}
            onToggleLike={handleToggleStoryLike}
            onToggleSave={handleToggleStorySave}
            onPublishStory={handlePublishStory}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
          />
        )}

        {(activeTab === 'profile' || activeTab === 'settings') && (
          <ProfileSettingsView mode={activeTab} />
        )}
      </main>

      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;