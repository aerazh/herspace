import React, { useState } from 'react';
import StoryCard from './StoryCard';

const TOPICS = ['All', 'Mythology', 'Self-Growth', 'Student Life', 'Poetry'];

function StoriesSection({ stories, onToggleLike, onToggleSave, onPublishStory }) {
  const [subView, setSubView] = useState('feed');
  const [libraryTab, setLibraryTab] = useState('Current Reads');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingStory, setReadingStory] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('Mythology');
  const [newBody, setNewBody] = useState('');
  const [postAnonymously, setPostAnonymously] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const filteredStories = stories.filter((story) => {
    const matchesTopic = selectedTopic === 'All' || story.topic === selectedTopic;
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  const savedStories = stories.filter((s) => s.saved);

  const handlePublish = () => {
    if (newTitle.trim() === '' || newBody.trim() === '') return;

    onPublishStory({
      id: Date.now(),
      title: newTitle.trim(),
      topic: newTopic,
      author: postAnonymously ? 'Anonymous' : 'Hannah',
      readTime: '3 min read',
      excerpt: newBody.trim().slice(0, 120) + '...',
      content: newBody.trim(),
      likes: 1,
      liked: true,
      saved: true,
    });

    setNewTitle('');
    setNewBody('');
    setIsPreviewing(false);
    setSubView('feed');
  };

  return (
    <section className="max-w-5xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-title text-lg tracking-[2px] text-[#923C45] uppercase m-0">
            HER STORIES
          </h2>
          <span className="font-tagline text-[#A8B58A] text-base">
            read, reflect & write your chapters
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'feed', label: 'FEED' },
            { id: 'library', label: `LIBRARY (${savedStories.length})` },
            { id: 'following', label: 'FOLLOWING' },
            { id: 'write', label: '+ WRITE' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubView(tab.id)}
              className={`px-4 py-1.5 rounded-full font-title text-xs tracking-[1.5px] cursor-pointer ${
                subView === tab.id
                  ? 'bg-[#B46A72] text-white border-0'
                  : 'bg-[#FADCE3]/70 text-[#923C45] border border-[#F7C8D3]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subView === 'feed' && (
        <>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="auth-input flex-1 rounded-full"
            />
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3.5 py-1.5 rounded-full font-title text-[11px] tracking-[1px] cursor-pointer ${
                    selectedTopic === topic
                      ? 'bg-[#923C45] text-white border-0'
                      : 'bg-white text-[#923C45] border border-[#F7C8D3]'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStories.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                onToggleLike={onToggleLike}
                onToggleSave={onToggleSave}
                onReadStory={setReadingStory}
              />
            ))}
          </div>
        </>
      )}

      {subView === 'library' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {['Current Reads', 'Archive', 'Reading List'].map((lt) => (
              <button
                key={lt}
                type="button"
                onClick={() => setLibraryTab(lt)}
                className={`px-4 py-1.5 rounded-full font-title text-xs tracking-[1px] cursor-pointer ${
                  libraryTab === lt
                    ? 'bg-[#A8B58A] text-white border-0'
                    : 'bg-white text-[#4A2529] border border-[#F7C8D3]'
                }`}
              >
                {lt}
              </button>
            ))}
          </div>

          {savedStories.length === 0 ? (
            <p className="font-body text-sm text-[#B99A9E] bg-white p-8 rounded-3xl border border-[#F7C8D3] text-center">
              No stories in {libraryTab} yet. Save a story from the Feed!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedStories.map((story) => (
                <StoryCard
                  key={story.id}
                  story={story}
                  onToggleLike={onToggleLike}
                  onToggleSave={onToggleSave}
                  onReadStory={setReadingStory}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {subView === 'following' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Selene Vance', genre: 'Mythology & Retellings', storiesCount: 12 },
            { name: 'Clara Morales', genre: 'Student Reflections', storiesCount: 8 },
            { name: 'Aria Chen', genre: 'Soft Poetry & Essays', storiesCount: 15 },
          ].map((author) => (
            <div
              key={author.name}
              className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3] text-center space-y-2"
            >
              <div className="w-12 h-12 rounded-full bg-[#FADCE3] text-[#923C45] font-title text-lg mx-auto flex items-center justify-center">
                {author.name[0]}
              </div>
              <h3 className="font-title text-sm text-[#4A2529] m-0">{author.name}</h3>
              <p className="font-body text-xs text-[#923C45] m-0">{author.genre}</p>
              <span className="font-body text-[11px] text-[#B99A9E] block">
                {author.storiesCount} published stories
              </span>
            </div>
          ))}
        </div>
      )}

      {subView === 'write' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-[#F7C8D3] space-y-4">
          {!isPreviewing ? (
            <>
              <h3 className="font-title text-sm tracking-[2px] text-[#923C45] uppercase m-0">
                WRITE A NEW STORY
              </h3>
              <input
                type="text"
                placeholder="Story Title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="auth-input w-full rounded-full box-border"
              />
              <select
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                className="auth-input rounded-full text-xs"
              >
                {TOPICS.filter((t) => t !== 'All').map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <textarea
                rows={7}
                placeholder="Pour your story onto the page..."
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                className="auth-input w-full rounded-3xl box-border"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="font-body text-xs text-[#4A2529] flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postAnonymously}
                    onChange={(e) => setPostAnonymously(e.target.checked)}
                  />
                  Publish anonymously
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPreviewing(true)}
                    className="btn-hs-outline rounded-full cursor-pointer"
                  >
                    PREVIEW STORY
                  </button>
                  <button
                    type="button"
                    onClick={handlePublish}
                    className="btn-hs-primary rounded-full cursor-pointer"
                  >
                    PUBLISH
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <span className="font-title text-[10px] tracking-[2px] text-[#A8B58A] uppercase">
                STORY PREVIEW
              </span>
              <h3 className="font-tan text-2xl text-[#923C45] m-0">
                {newTitle || 'Untitled Story'}
              </h3>
              <p className="font-body text-xs text-[#B99A9E]">
                By {postAnonymously ? 'Anonymous' : 'Hannah'} · {newTopic}
              </p>
              <p className="font-body text-sm text-[#4A2529] whitespace-pre-line leading-relaxed bg-[#FAF4EC] p-5 rounded-2xl">
                {newBody || 'Your story body will appear here...'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsPreviewing(false)}
                  className="btn-hs-outline rounded-full cursor-pointer"
                >
                  BACK TO EDIT
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  className="btn-hs-primary rounded-full cursor-pointer"
                >
                  PUBLISH NOW
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {readingStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setReadingStory(null)}
            className="fixed inset-0 bg-[#4A2529]/35"
          />
          <div className="relative z-10 w-full max-w-xl bg-[#F5EFE4] rounded-3xl p-6 border-2 border-[#B46A72] max-h-[85vh] overflow-y-auto space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-title text-[10px] tracking-[2px] px-3 py-0.5 rounded-full bg-[#FADCE3] text-[#923C45]">
                {readingStory.topic}
              </span>
              <button
                type="button"
                onClick={() => setReadingStory(null)}
                className="bg-transparent border-0 text-[#4A2529] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <h3 className="font-tan text-2xl text-[#923C45] m-0">
              {readingStory.title}
            </h3>
            <p className="font-body text-xs text-[#B99A9E]">
              By {readingStory.author} · {readingStory.readTime}
            </p>
            <p className="font-body text-sm text-[#4A2529] leading-relaxed whitespace-pre-line">
              {readingStory.content}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default StoriesSection;