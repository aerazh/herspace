import { useState } from 'react';
import StoryCard from './StoryCard';

function StoriesSection({ stories, onToggleBookmark, onToggleLike, onPublishStory }) {
  // Interactive States for Search, Category Filter, and Sub-Views
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [subView, setSubView] = useState('feed'); // 'feed' | 'reader' | 'library' | 'write'
  const [activeStory, setActiveStory] = useState(null);

  // Controlled Form States for Writing a New Story
  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('Love');
  const [newBody, setNewBody] = useState('');
  const [postAnonymously, setPostAnonymously] = useState(true);
  const [writeError, setWriteError] = useState('');

  const topics = ['All', 'Love', 'Relationship', 'Education', 'Work'];

  // Filter stories by search input and selected topic pill
  const visibleStories = stories.filter(function (story) {
    const matchesTopic = selectedTopic === 'All' || story.category === selectedTopic;
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  // Saved/Bookmarked stories for the Library sub-view
  const savedStories = stories.filter(function (story) {
    return story.bookmarked === true;
  });

  function handleOpenStory(story) {
    setActiveStory(story);
    setSubView('reader');
  }

  function handleCreateStory(e) {
    e.preventDefault();

    if (newTitle.trim() === '' || newBody.trim() === '') {
      setWriteError('Please fill in both the story title and your story content.');
      return;
    }

    const createdStory = {
      id: Date.now(),
      author: postAnonymously ? 'Anonymous' : 'Hannah',
      timeAgo: 'Just now',
      readTime: '4 min read . Dec 8',
      category: newTopic,
      title: newTitle.toUpperCase(),
      image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=600&q=80',
      content: newBody,
      bookmarked: false,
      liked: false,
    };

    onPublishStory(createdStory);
    setNewTitle('');
    setNewBody('');
    setWriteError('');
    setSubView('feed');
  }

  // SUB-VIEW 1: STORY READER
  if (subView === 'reader' && activeStory !== null) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setSubView('feed')}
          className="w-7 h-7 rounded-full bg-[#B46A72] text-white text-xs flex items-center justify-center mb-2 cursor-pointer"
        >
          {'<'}
        </button>

        <div className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm">
          <h3 className="font-title text-xs leading-relaxed text-[#B46A72] tracking-[1.5px] mb-3">
            {activeStory.title}
          </h3>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gradient-to-b from-[#bfe6ff] to-[#8ab946] inline-block"></span>
              <span className="text-[10px] font-medium">{activeStory.author}</span>
            </div>
            <span className="text-[10px] text-gray-600">{activeStory.readTime}</span>
          </div>

          <img
            src={activeStory.image}
            alt={activeStory.title}
            className="w-full h-48 object-cover mb-3"
          />

          <p className="text-xs leading-relaxed text-[#222] whitespace-pre-line">
            {activeStory.content}
          </p>
        </div>
      </div>
    );
  }

  // SUB-VIEW 2: SAVED STORIES LIBRARY
  if (subView === 'library') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setSubView('feed')}
          className="w-7 h-7 rounded-full bg-[#B46A72] text-white text-xs flex items-center justify-center mb-2 cursor-pointer"
        >
          {'<'}
        </button>

        <div className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm min-h-[480px]">
          <div className="bg-white rounded-full px-4 py-2 text-center font-title text-xs tracking-[3px] text-[#923C45] mb-4 shadow-sm">
            📖 SAVED STORIES ({savedStories.length})
          </div>

          {savedStories.length === 0 ? (
            <p className="text-center text-xs text-[#923C45] py-10">
              No saved stories yet. Click "Save" on any story in the feed!
            </p>
          ) : (
            savedStories.map(function (story, idx) {
              return (
                <StoryCard
                  key={story.id}
                  story={story}
                  index={idx}
                  onToggleBookmark={onToggleBookmark}
                  onToggleLike={onToggleLike}
                  onSelectStory={handleOpenStory}
                />
              );
            })
          )}
        </div>
      </div>
    );
  }

  // SUB-VIEW 3: WRITE A STORY
  if (subView === 'write') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setSubView('feed')}
          className="w-7 h-7 rounded-full bg-[#B46A72] text-white text-xs flex items-center justify-center mb-2 cursor-pointer"
        >
          {'<'}
        </button>

        <form onSubmit={handleCreateStory} className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm">
          <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2 mb-3">
            <span className="font-title text-[10px] tracking-[2px] text-[#B46A72]">TITLE:</span>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter story title..."
              className="w-full text-xs focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pb-3 mb-3 border-b border-[#F7C8D3]">
            {['Love', 'Relationship', 'Education', 'Work'].map(function (topic) {
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setNewTopic(topic)}
                  className={`px-3 py-1 rounded-full text-[10px] font-medium cursor-pointer ${
                    newTopic === topic
                      ? 'bg-[#B46A72] text-white'
                      : 'bg-white text-[#222]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {writeError !== '' ? (
            <div className="bg-white text-[#923C45] text-xs p-2 rounded-xl mb-2">
              {writeError}
            </div>
          ) : null}

          <textarea
            rows="9"
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Write your story here..."
            className="w-full bg-transparent text-xs focus:outline-none mb-3"
          ></textarea>

          <div className="flex justify-between items-center pt-2 border-t border-[#F7C8D3]">
            <label className="flex items-center gap-2 text-[10px] cursor-pointer">
              <input
                type="checkbox"
                checked={postAnonymously}
                onChange={(e) => setPostAnonymously(e.target.checked)}
              />
              <span>Post Anonymously</span>
            </label>

            <button
              type="submit"
              className="px-5 py-1.5 rounded-full bg-[#B46A72] text-white font-title text-[10px] tracking-[2px] cursor-pointer"
            >
              POST STORY
            </button>
          </div>
        </form>
      </div>
    );
  }

  // MAIN STORIES FEED VIEW
  return (
    <div className="bg-[#F2E2E4] rounded-[28px] p-4 shadow-sm min-h-[540px] flex flex-col justify-between">
      <div>
        {/* Live Search Pill */}
        <div className="bg-white rounded-full px-3 py-2 flex items-center mb-3 shadow-sm">
          <span className="w-7 h-7 rounded-full border border-[#F7C8D3] text-[#B46A72] flex items-center justify-center text-xs mr-2">
            🔍
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="SEARCH STORIES"
            className="w-full text-center font-title text-[10px] tracking-[3px] text-[#923C45] focus:outline-none"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex justify-between gap-1 pb-3 mb-3 border-b border-[#F7C8D3] overflow-x-auto">
          {topics.map(function (topic) {
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-3 py-1.5 text-[10px] font-medium cursor-pointer ${
                  selectedTopic === topic
                    ? 'bg-[#F7C8D3] text-[#923C45] font-semibold'
                    : 'bg-white text-[#222]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="font-title text-[10px] tracking-[3px] text-[#B46A72] mb-3">
          TRENDING STORIES
        </div>

        {/* Dynamic Story List via .map() */}
        {visibleStories.length === 0 ? (
          <p className="text-center text-xs text-[#923C45] py-6">
            No stories matched your search.
          </p>
        ) : (
          visibleStories.map(function (story, index) {
            return (
              <StoryCard
                key={story.id}
                story={story}
                index={index}
                onToggleBookmark={onToggleBookmark}
                onToggleLike={onToggleLike}
                onSelectStory={handleOpenStory}
              />
            );
          })
        )}
      </div>

      {/* Bottom 3 Action Circles: Feed | Library | Write */}
      <div className="flex justify-around items-center pt-3">
        <button
          type="button"
          onClick={() => setSubView('feed')}
          className="w-12 h-12 rounded-full bg-[#923C45] text-[#F7C8D3] flex items-center justify-center text-lg cursor-pointer"
          title="Stories Feed"
        >
          👥
        </button>
        <button
          type="button"
          onClick={() => setSubView('library')}
          className="w-12 h-12 rounded-full bg-[#F7C8D3] text-[#B46A72] flex items-center justify-center text-lg cursor-pointer"
          title="Saved Stories Library"
        >
          📖
        </button>
        <button
          type="button"
          onClick={() => setSubView('write')}
          className="w-12 h-12 rounded-full bg-[#F7C8D3] text-[#B46A72] flex items-center justify-center text-lg cursor-pointer"
          title="Write a Story"
        >
          ✎
        </button>
      </div>
    </div>
  );
}

export default StoriesSection;