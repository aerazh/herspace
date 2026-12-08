// src/components/StoryCard.jsx
import React from 'react';

function StoryCard({ story, onToggleLike, onToggleSave, onReadStory }) {
  return (
    <article
      className="p-3.5 rounded-2xl space-y-2"
      style={{ backgroundColor: '#FAF8F8', border: '1px solid #FADCE3' }}
    >
      <div className="flex items-center justify-between">
        <span
          className="font-title text-[8px] tracking-[1.5px] uppercase px-2.5 py-0.5 rounded-full"
          style={{ backgroundColor: '#FADCE3', color: '#923C45' }}
        >
          {story.topic}
        </span>
        <span className="font-mont text-[9px] text-[#B99A9E]">{story.readTime}</span>
      </div>

      <h3 className="font-tan text-lg text-[#923C45] m-0 leading-tight">
        {story.title}
      </h3>
      <p className="font-body text-[11px] text-[#4A2529]/85 m-0 leading-relaxed">
        {story.excerpt}
      </p>

      <div className="pt-2 border-t border-[#FADCE3] flex items-center justify-between">
        <span className="font-mont text-[9px] text-[#555]">
          By <strong>{story.author}</strong>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(story.id)}
            className="font-title text-[10px] bg-transparent border-0 p-0 cursor-pointer"
            style={{ color: story.liked ? '#923C45' : '#B99A9E' }}
          >
            ♥ {story.likes}
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(story.id)}
            className="font-title text-[8px] tracking-[1px] px-2 py-0.5 rounded-full cursor-pointer"
            style={
              story.saved
                ? { backgroundColor: '#A8B58A', color: 'white', border: 'none' }
                : { backgroundColor: 'white', color: '#923C45', border: '1px solid #B46A72' }
            }
          >
            {story.saved ? 'SAVED' : 'SAVE'}
          </button>

          <button
            type="button"
            onClick={() => onReadStory(story)}
            className="font-title text-[8px] tracking-[1.5px] px-2.5 py-0.5 rounded-full text-white border-0 cursor-pointer"
            style={{ backgroundColor: '#B46A72' }}
          >
            READ {">"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default StoryCard;