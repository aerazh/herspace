import React, { useState } from 'react';

function CommunitySection({ discussions, onAddDiscussion, onToggleLikePost, onAddReply }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [postAnon, setPostAnon] = useState(true);
  const [activePostId, setActivePostId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const filteredPosts = discussions.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activePost = discussions.find((d) => d.id === activePostId);

  const handlePublishPost = (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    onAddDiscussion({
      id: Date.now(),
      author: postAnon ? 'anonymous' : 'Hannah',
      timeAgo: 'now',
      title: newContent.trim(),
      content: newContent.trim(),
      likes: 1,
      liked: true,
      replies: [],
    });

    setNewContent('');
    setIsAsking(false);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activePost) return;
    onAddReply(activePost.id, {
      id: Date.now(),
      author: 'Hannah',
      timeAgo: 'now',
      text: replyText.trim(),
    });
    setReplyText('');
  };

  return (
    <div className="comm-container px-4">
      {/* SEARCH DISCUSSIONS PILL */}
      <div className="bg-white rounded-full px-3 py-2 mb-3 shadow-sm">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="SEARCH DISCUSSIONS"
          className="w-full border-0 text-center p-0 font-title bg-transparent focus:outline-none"
          style={{ fontSize: '10px', letterSpacing: '3px', color: '#923C45' }}
        />
      </div>

      {/* ASK COMMUNITY BOX */}
      <div className="pink-shadow-box p-3 mb-3">
        <div className="flex items-center gap-3">
          <i className="bi bi-flower1 shrink-0" style={{ fontSize: '2.1rem', color: '#B46A72' }} />
          <div className="flex-1 text-center">
            <div className="font-mont text-[11px] font-medium text-[#222] mb-2">
              Do you have something on your mind?
            </div>
            <button
              type="button"
              onClick={() => setIsAsking(!isAsking)}
              className="mauve-pill-shadow px-4 py-1.5 font-title cursor-pointer underline"
              style={{ fontSize: '9px', letterSpacing: '2px' }}
            >
              {isAsking ? 'CLOSE' : 'ASK COMMUNITY'}
            </button>
          </div>
        </div>

        {isAsking && (
          <form onSubmit={handlePublishPost} className="mt-3 pt-3 border-t border-[#FADCE3] space-y-2">
            <textarea
              rows={3}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Ask your sisters anything..."
              className="auth-input w-full rounded-2xl box-border text-xs"
            />
            <div className="flex items-center justify-between">
              <label className="font-mont text-[10px] text-[#4A2529] flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={postAnon}
                  onChange={(e) => setPostAnon(e.target.checked)}
                />
                Post anonymously
              </label>
              <button
                type="submit"
                className="mauve-pill-shadow px-4 py-1 font-title text-[9px] tracking-[2px] cursor-pointer"
              >
                POST
              </button>
            </div>
          </form>
        )}
      </div>

      {/* DISCUSSION FEED */}
      {filteredPosts.map((post) => (
        <div key={post.id} className="pink-shadow-box p-3 mb-3">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="avatar-sky" />
              <span className="font-mont text-[10px] font-medium text-[#222]">
                {post.author}
              </span>
              <span className="font-mont text-[9px] text-[#666]">{post.timeAgo}</span>
            </div>
            <i className="bi bi-three-dots-vertical" style={{ color: '#B46A72', fontSize: '14px' }} />
          </div>

          <p className="mb-3 pl-11 font-mont text-[10.5px] font-normal text-[#222]">
            {post.title}
          </p>

          <div
            className="flex justify-between items-center pl-11"
            style={{ color: '#B46A72', fontSize: '14px' }}
          >
            <div className="flex gap-3.5 items-center">
              <button
                type="button"
                onClick={() => setActivePostId(post.id)}
                className="bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                style={{ color: '#B46A72' }}
              >
                <i className="bi bi-chat-dots" />
                {post.replies.length > 0 && (
                  <span className="font-mont text-[9px]">{post.replies.length}</span>
                )}
              </button>
              <i className="bi bi-arrow-repeat" />
              <button
                type="button"
                onClick={() => onToggleLikePost(post.id)}
                className="bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                style={{ color: '#B46A72' }}
              >
                <i className={post.liked ? 'bi bi-heart-fill' : 'bi bi-heart'} />
                <span className="font-mont text-[9px]">{post.likes}</span>
              </button>
            </div>
            <i className="bi bi-share" />
          </div>
        </div>
      ))}

      {/* REPLIES & COMMENTS MODAL */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActivePostId(null)}
            className="fixed inset-0 bg-black/35"
          />
          <div
            className="relative z-10 w-full max-w-[420px] rounded-3xl p-4 max-h-[85vh] flex flex-col"
            style={{ backgroundColor: '#FAF4EC', border: '2px solid #F7C8D3' }}
          >
            <div className="flex items-center justify-between pb-2">
              <span
                className="font-title"
                style={{ color: '#923C45', letterSpacing: '2px', fontSize: '12px' }}
              >
                REPLIES & COMMENTS
              </span>
              <button
                type="button"
                onClick={() => setActivePostId(null)}
                className="bg-transparent border-0 text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto space-y-2 flex-1 py-2">
              <div
                className="bg-white p-2.5 rounded-2xl mb-2"
                style={{ border: '1px solid #F7C8D3' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="avatar-sky" style={{ width: '22px', height: '22px' }} />
                  <span className="font-mont text-[10px] font-medium">
                    {activePost.author} · {activePost.timeAgo}
                  </span>
                </div>
                <div className="font-mont text-[11px] font-medium text-[#222]">
                  {activePost.title}
                </div>
              </div>

              {activePost.replies.length === 0 ? (
                <p className="font-mont text-[11px] text-center text-[#666] py-4">
                  No replies yet. Be the first to reply!
                </p>
              ) : (
                activePost.replies.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-2.5 rounded-2xl"
                    style={{ backgroundColor: '#F2E2E4' }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-mont text-[10px] font-medium text-[#923C45]">
                        {rep.author}
                      </span>
                      <span className="font-mont text-[9px] text-[#666]">
                        {rep.timeAgo || 'now'}
                      </span>
                    </div>
                    <p className="m-0 font-mont text-[11px] text-[#222]">{rep.text}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendReply} className="pt-2 flex">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a reply..."
                className="flex-1 bg-white rounded-l-full px-3 py-2 text-[11px] focus:outline-none"
                style={{ border: '1.5px solid #F7C8D3' }}
              />
              <button
                type="submit"
                className="rounded-r-full font-title text-white px-4 border-0 cursor-pointer"
                style={{ backgroundColor: '#B46A72', fontSize: '9px' }}
              >
                SEND
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CommunitySection;