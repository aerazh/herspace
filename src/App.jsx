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
  { id: 1, title: 'Finish USERDES mobile wireframes', category: 'School', dueDate: 'Thu 5PM', completed: false },
  { id: 2, title: 'Review DISCRET truth tables', category: 'School', dueDate: 'Fri 9AM', completed: true },
  { id: 3, title: 'Prepare night shift apron & name tag', category: 'Work', dueDate: 'Thu 6PM', completed: false },
  { id: 4, title: 'Evening 20-minute stretch & hydration', category: 'Health', dueDate: null, completed: true },
];

const INITIAL_SCHEDULE = [
  { id: 1, title: 'DISCRET', time: '7:30 AM - 9:00 AM', location: 'Room 204', type: 'SCHOOL' },
  { id: 2, title: 'USERDES', time: '9:30 AM - 11:00 AM', location: 'Room 318', type: 'SCHOOL' },
  { id: 3, title: 'QUAMET1', time: '11:30 AM - 1:00 PM', location: 'Room 402', type: 'SCHOOL' },
  { id: 4, title: 'WORK NIGHT SHIFT', time: '6:00 PM - 11:00 PM', location: 'Main Branch', type: 'WORK' },
];

const INITIAL_STORIES = [
  {
    id: 1,
    title: 'Letters Persephone Never Sent',
    topic: 'Mythology',
    author: 'Selene Vance',
    readTime: '4 min read',
    excerpt: 'Between pomegranate seeds and winter frost, she learned that softness is its own kind of crown.',
    content:
      'Between pomegranate seeds and winter frost, she learned that softness is its own kind of crown.\n\nEvery spring she returned not as the girl who had been taken, but as the woman who knew how to tend both gardens.',
    likes: 34,
    liked: false,
    saved: true,
  },
  {
    id: 2,
    title: 'Romanticizing 6 AM Commutes',
    topic: 'Student Life',
    author: 'Clara Morales',
    readTime: '3 min read',
    excerpt: 'How a thermos of warm matcha and a quiet playlist turned exhausting mornings into peace.',
    content:
      'How a thermos of warm matcha and a quiet playlist turned exhausting mornings into peace.\n\nInstead of rushing through the dawn, I started treating the first thirty minutes of the day as sacred quiet.',
    likes: 21,
    liked: true,
    saved: false,
  },
];

const INITIAL_DISCUSSIONS = [
  {
    id: 1,
    author: 'Anonymous Sister',
    timeAgo: '2h ago',
    title: 'How do you balance working night shifts with morning classes?',
    content: 'I have a 9:30 AM lecture right after closing shifts twice a week. Any realistic sleep or meal prep tips?',
    likes: 19,
    liked: false,
    replies: [
      { id: 101, author: 'Maya', text: 'Prep overnight oats before your shift so breakfast requires zero brainpower!' },
      { id: 102, author: 'Chloe', text: 'A strict 90-minute afternoon power nap on shift days saved my GPA.' },
    ],
  },
  {
    id: 2,
    author: 'Sofia R.',
    timeAgo: '5h ago',
    title: 'Favorite cozy study spots around campus?',
    content: 'Looking for somewhere quiet with outlets where I can finish my UI prototype this week.',
    likes: 12,
    liked: true,
    replies: [],
  },
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, category: 'COMMUNITY', message: 'Maya replied to your saved discussion on night shifts.', time: '15m ago', unread: true },
  { id: 2, category: 'TASKS', message: 'Reminder: Finish USERDES mobile wireframes due today at 5PM.', time: '1h ago', unread: true },
  { id: 3, category: 'STORIES', message: 'Selene Vance published a new Mythology chapter.', time: 'Yesterday', unread: false },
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
    <div className="min-h-screen flex flex-col">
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
            tasks={tasks}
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