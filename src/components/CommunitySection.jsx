import React, { useState } from 'react';

function CommunitySection({ discussions, onAddDiscussion, onToggleLikePost, onAddReply }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [postAnon, setPostAnon] = useState(true);
  const [activePostId, setActivePostId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const wordCount = newContent.trim()
    ? newContent.trim().split(/\s+/).length
    : 0;

  const filteredPosts = discussions.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activePost = discussions.find((d) => d.id === activePostId);

  const handlePublishPost = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    onAddDiscussion({
      id: Date.now(),
      author: postAnon ? 'Anonymous Sister' : 'Hannah',
      timeAgo: 'Just now',
      title: newTitle.trim(),
      content: newContent.trim(),
      likes: 1,
      liked: true,
      replies: [],
    });

    setNewTitle('');
    setNewContent('');
    setIsAsking(false);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activePost) return;
    onAddReply(activePost.id, {
      id: Date.now(),
      author: 'Hannah',
      text: replyText.trim(),
    });
    setReplyText('');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-title text-lg tracking-[2px] text-[#923C45] uppercase m-0">
          HER COMMUNITY
        </h2>
        <span className="font-tagline text-[#A8B58A] text-base">
          safe advice & shared wisdom
        </span>
      </div>

      <div className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3] space-y-3">
        <input
          type="text"
          placeholder="SEARCH DISCUSSIONS..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="auth-input w-full rounded-full box-border"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <p className="font-body text-sm text-[#4A2529] m-0">
            Do you have something on your mind?
          </p>
          <button
            type="button"
            onClick={() => setIsAsking(!isAsking)}
            className="btn-hs-primary rounded-full cursor-pointer shrink-0"
          >
            {isAsking ? 'CLOSE' : 'ASK COMMUNITY'}
          </button>
        </div>

        {isAsking && (
          <form
            onSubmit={handlePublishPost}
            className="pt-4 border-t border-[#F7C8D3] space-y-3"
          >
            <input
              type="text"
              placeholder="Discussion headline..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="auth-input w-full rounded-full box-border"
            />
            <textarea
              rows={4}
              placeholder="Share your question or thoughts with the community..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="auth-input w-full rounded-3xl box-border"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-body text-xs text-[#4A2529] flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={postAnon}
                  onChange={(e) => setPostAnon(e.target.checked)}
                />
                Post anonymously
              </label>
              <span className="font-body text-xs text-[#B99A9E]">
                {wordCount} words
              </span>
              <button
                type="submit"
                className="btn-hs-primary rounded-full cursor-pointer"
              >
                POST QUESTION
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="space-y-3.5">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3] space-y-2.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-title tracking-[1px] text-[#923C45]">
                {post.author}
              </span>
              <span className="font-body text-[#B99A9E]">{post.timeAgo}</span>
            </div>

            <h3 className="font-body text-base font-bold text-[#4A2529] m-0">
              {post.title}
            </h3>
            <p className="font-body text-sm text-[#4A2529]/85 m-0 leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center gap-4 pt-2 border-t border-[#FADCE3]">
              <button
                type="button"
                onClick={() => onToggleLikePost(post.id)}
                className={`font-title text-xs tracking-[1px] bg-transparent border-0 p-0 cursor-pointer ${
                  post.liked ? 'text-[#923C45]' : 'text-[#B99A9E]'
                }`}
              >
                ♥ {post.likes} LIKES
              </button>
              <button
                type="button"
                onClick={() => setActivePostId(post.id)}
                className="font-title text-xs tracking-[1px] text-[#B46A72] hover:text-[#923C45] bg-transparent border-0 p-0 cursor-pointer"
              >
                💬 {post.replies.length} REPLIES
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActivePostId(null)}
            className="fixed inset-0 bg-[#4A2529]/35"
          />
          <div className="relative z-10 w-full max-w-lg bg-[#F5EFE4] rounded-3xl p-6 border-2 border-[#B46A72] max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#B46A72]/20">
              <h3 className="font-title text-xs tracking-[2px] text-[#923C45] uppercase m-0">
                REPLIES & COMMENTS
              </h3>
              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="bg-transparent border-0 text-[#4A2529] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-3 overflow-y-auto space-y-3 flex-1">
              <div className="bg-white p-4 rounded-2xl border border-[#F7C8D3]">
                <p className="font-body text-sm font-bold text-[#4A2529] m-0">
                  {activePost.title}
                </p>
                <p className="font-body text-xs text-[#4A2529]/80 mt-1 mb-0">
                  {activePost.content}
                </p>
              </div>

              {activePost.replies.length === 0 ? (
                <p className="font-body text-xs text-center text-[#B99A9E] py-4">
                  No replies yet. Be the first to support her!
                </p>
              ) : (
                activePost.replies.map((rep) => (
                  <div
                    key={rep.id}
                    className="bg-[#FADCE3]/60 p-3.5 rounded-2xl border border-[#F7C8D3]"
                  >
                    <span className="font-title text-[10px] tracking-[1.5px] text-[#923C45] block">
                      {rep.author}
                    </span>
                    <p className="font-body text-xs text-[#4A2529] mt-1 mb-0">
                      {rep.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendReply} className="pt-3 flex gap-2">
              <input
                type="text"
                placeholder="Write a supportive reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="auth-input flex-1 rounded-full"
              />
              <button
                type="submit"
                className="btn-hs-primary rounded-full cursor-pointer"
              >
                SEND
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default CommunitySection;