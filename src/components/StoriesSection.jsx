import React, { useState } from 'react';

const STORY_TABS = ['Love', 'Relationship', 'Education', 'Work'];

function StoriesSection({ stories, onToggleLike, onToggleSave, onPublishStory }) {
  const [screen, setScreen] = useState('dashboard'); // 'dashboard' | 'reader' | 'following' | 'library' | 'write'
  const [activeCategory, setActiveCategory] = useState('Love');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStory, setSelectedStory] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('Love');
  const [newBody, setNewBody] = useState('');

  const filteredStories = stories.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openReader = (story) => {
    setSelectedStory(story);
    setScreen('reader');
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;

    onPublishStory({
      id: Date.now(),
      title: newTitle.trim().toUpperCase(),
      topic: newTopic,
      author: 'Hannah',
      timeAgo: 'now',
      readTime: '4 min read . Jul 30',
      image:
        'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80',
      content: newBody.trim(),
      likes: 1,
      liked: true,
      saved: true,
    });

    setNewTitle('');
    setNewBody('');
    setScreen('dashboard');
  };

  return (
    <div className="stories-wrapper px-4">
      {/* MAIN DASHBOARD PANEL (stories.html) */}
      {screen === 'dashboard' && (
        <div className="stories-panel shadow-sm flex flex-col justify-between">
          <div>
            {/* SEARCH BAR */}
            <div className="bg-white rounded-full px-3 py-2 flex items-center mb-3 shadow-sm">
              <span
                className="rounded-full flex items-center justify-center mr-2 shrink-0"
                style={{
                  width: '28px',
                  height: '28px',
                  border: '1.5px solid #F7C8D3',
                  color: '#F7C8D3',
                }}
              >
                <i className="bi bi-search" style={{ fontSize: '12px' }} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH STORIES"
                className="w-full border-0 text-center p-0 font-title bg-transparent focus:outline-none"
                style={{ fontSize: '10px', letterSpacing: '3px', color: '#923C45' }}
              />
            </div>

            {/* CATEGORY PILLS */}
            <div
              className="flex justify-between gap-1 pb-3 mb-3"
              style={{ borderBottom: '1.5px solid #F7C8D3' }}
            >
              {STORY_TABS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`cat-pill-white cursor-pointer ${
                    activeCategory === cat ? 'active' : ''
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* TRENDING STORIES HEADER */}
            <div
              className="font-title mb-3"
              style={{ fontSize: '10.5px', letterSpacing: '3px', color: '#B46A72' }}
            >
              TRENDING STORIES
            </div>

            {/* NUMBERED TRENDING STORIES LIST */}
            {filteredStories.map((story, idx) => (
              <div
                key={story.id}
                className="flex items-start justify-between gap-2 mb-4"
              >
                <div className="flex gap-2">
                  <span className="story-number">{idx + 1}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="rounded-full inline-block shrink-0"
                        style={{
                          width: '22px',
                          height: '22px',
                          background: 'linear-gradient(#bfe6ff, #8ab946)',
                        }}
                      />
                      <span className="font-mont text-[10px] font-medium text-[#222]">
                        {story.author}
                      </span>
                      <span className="font-mont text-[9px] text-[#555]">
                        {story.timeAgo || '19h'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openReader(story)}
                      className="text-left bg-transparent border-0 p-0 block font-title mb-2 cursor-pointer"
                      style={{
                        fontSize: '10px',
                        lineHeight: 1.4,
                        color: '#B46A72',
                        letterSpacing: '1px',
                      }}
                    >
                      {story.title}
                    </button>

                    <div className="flex justify-between items-center">
                      <div
                        className="flex gap-2.5"
                        style={{ color: '#B46A72', fontSize: '13px' }}
                      >
                        <button
                          type="button"
                          onClick={() => onToggleSave(story.id)}
                          className="bg-transparent border-0 p-0 cursor-pointer"
                          style={{ color: '#B46A72' }}
                        >
                          <i className={story.saved ? 'bi bi-bookmark-fill' : 'bi bi-bookmark'} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleLike(story.id)}
                          className="bg-transparent border-0 p-0 cursor-pointer"
                          style={{ color: '#B46A72' }}
                        >
                          <i className={story.liked ? 'bi bi-heart-fill' : 'bi bi-heart'} />
                        </button>
                      </div>
                      <i
                        className="bi bi-three-dots-vertical"
                        style={{ color: '#B46A72', fontSize: '13px' }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openReader(story)}
                  className="bg-transparent border-0 p-0 cursor-pointer shrink-0"
                >
                  <img src={story.image} alt={story.title} className="story-thumb" />
                </button>
              </div>
            ))}
          </div>

          {/* 3 BOTTOM CIRCLE BUTTONS (Following, Library, Write) */}
          <div className="flex justify-around items-center pt-2">
            <button
              type="button"
              onClick={() => setScreen('following')}
              className="story-circle-btn cursor-pointer"
              title="Following Authors"
            >
              <i className="bi bi-people-fill" />
            </button>
            <button
              type="button"
              onClick={() => setScreen('library')}
              className="story-circle-btn cursor-pointer"
              title="Saved Stories Library"
            >
              <i className="bi bi-book-half" />
            </button>
            <button
              type="button"
              onClick={() => setScreen('write')}
              className="story-circle-btn cursor-pointer"
              title="Write a Story"
            >
              <i className="bi bi-pencil-square" />
            </button>
          </div>
        </div>
      )}

      {/* ARTICLE READER VIEW (#screen-reader from stories.html) */}
      {screen === 'reader' && selectedStory && (
        <div>
          <div className="mb-2">
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className="rounded-full p-0 flex items-center justify-center border-0 cursor-pointer text-xs font-bold"
              style={{
                width: '28px',
                height: '28px',
                backgroundColor: '#B46A72',
                color: 'white',
              }}
            >
              {"<"}
            </button>
          </div>

          <div className="stories-panel shadow-sm">
            <h4
              className="font-title mb-3"
              style={{
                fontSize: '13px',
                lineHeight: 1.5,
                color: '#B46A72',
                letterSpacing: '1.5px',
              }}
            >
              {selectedStory.title}
            </h4>

            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="rounded-full inline-block"
                  style={{
                    width: '24px',
                    height: '24px',
                    background: 'linear-gradient(#bfe6ff, #8ab946)',
                  }}
                />
                <span className="font-mont text-[10px] font-medium">
                  {selectedStory.author}
                </span>
              </div>
              <span className="font-mont text-[10px]">
                {selectedStory.readTime}
              </span>
            </div>

            <img
              src={selectedStory.image}
              alt={selectedStory.title}
              className="w-full mb-3"
              style={{ height: '200px', objectFit: 'cover' }}
            />

            <div className="font-mont text-[10.5px] leading-relaxed text-[#222] whitespace-pre-line">
              {selectedStory.content}
            </div>
          </div>
        </div>
      )}

      {/* FOLLOWING AUTHORS VIEW */}
      {screen === 'following' && (
        <div className="stories-panel shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className="rounded-full w-7 h-7 border-0 text-white font-bold cursor-pointer"
              style={{ backgroundColor: '#B46A72' }}
            >
              {"<"}
            </button>
            <span className="font-title text-xs tracking-[2px] text-[#923C45]">
              FOLLOWING AUTHORS
            </span>
            <span className="w-7" />
          </div>

          {['Flare Hennessy', 'Ali Hazewood', 'Abby Jimenez'].map((author) => (
            <div
              key={author}
              className="bg-white p-3 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="avatar-sky" />
                <span className="font-mont text-xs font-semibold text-[#222]">{author}</span>
              </div>
              <span
                className="font-title text-[8px] px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: '#A8B58A' }}
              >
                FOLLOWING
              </span>
            </div>
          ))}
        </div>
      )}

      {/* LIBRARY (SAVED STORIES) VIEW */}
      {screen === 'library' && (
        <div className="stories-panel shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className="rounded-full w-7 h-7 border-0 text-white font-bold cursor-pointer"
              style={{ backgroundColor: '#B46A72' }}
            >
              {"<"}
            </button>
            <span className="font-title text-xs tracking-[2px] text-[#923C45]">
              SAVED LIBRARY
            </span>
            <span className="w-7" />
          </div>

          {stories.filter((s) => s.saved).length === 0 ? (
            <p className="font-mont text-xs text-center text-[#666] py-8">
              Bookmark a story from Trending Stories to save it here!
            </p>
          ) : (
            stories
              .filter((s) => s.saved)
              .map((story) => (
                <div
                  key={story.id}
                  onClick={() => openReader(story)}
                  className="bg-white p-3 rounded-2xl flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div>
                    <div className="font-title text-[10px] text-[#B46A72]">{story.title}</div>
                    <div className="font-mont text-[9px] text-[#666] mt-1">{story.author}</div>
                  </div>
                  <img src={story.image} alt="" className="w-16 h-12 object-cover rounded" />
                </div>
              ))
          )}
        </div>
      )}

      {/* WRITE A STORY VIEW */}
      {screen === 'write' && (
        <form onSubmit={handlePublish} className="stories-panel shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setScreen('dashboard')}
              className="rounded-full w-7 h-7 border-0 text-white font-bold cursor-pointer"
              style={{ backgroundColor: '#B46A72' }}
            >
              {"<"}
            </button>
            <span className="font-title text-xs tracking-[2px] text-[#923C45]">
              WRITE A STORY
            </span>
            <span className="w-7" />
          </div>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Story Headline..."
            className="auth-input w-full rounded-full box-border text-xs"
          />
          <select
            value={newTopic}
            onChange={(e) => setNewTopic(e.target.value)}
            className="auth-input w-full rounded-full text-xs"
          >
            {STORY_TABS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <textarea
            rows={7}
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Write your chapter..."
            className="auth-input w-full rounded-3xl box-border text-xs"
          />
          <button
            type="submit"
            className="btn-hs-primary w-full rounded-full cursor-pointer"
          >
            PUBLISH STORY
          </button>
        </form>
      )}
    </div>
  );
}

export default StoriesSection;