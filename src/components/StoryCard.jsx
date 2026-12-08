import React from 'react';

function StoryCard({ story, onToggleLike, onToggleSave, onReadStory }) {
  return (
    <article className="bg-white rounded-3xl p-5 border-2 border-[#F7C8D3] flex flex-col justify-between shadow-xs">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-title text-[10px] tracking-[1.5px] uppercase px-3 py-0.5 rounded-full bg-[#FADCE3] text-[#923C45]">
            {story.topic}
          </span>
          <span className="font-body text-xs text-[#B99A9E]">{story.readTime}</span>
        </div>

        <h3 className="font-tan text-xl text-[#923C45] mt-1 mb-1.5">
          {story.title}
        </h3>
        <p className="font-body text-xs text-[#4A2529]/80 leading-relaxed mb-3">
          {story.excerpt}
        </p>
      </div>

      <div className="pt-3 border-t border-[#FADCE3] flex items-center justify-between">
        <span className="font-body text-xs text-[#4A2529]">
          By <strong>{story.author}</strong>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(story.id)}
            className={`font-title text-xs bg-transparent border-0 cursor-pointer ${
              story.liked ? 'text-[#923C45]' : 'text-[#B99A9E]'
            }`}
          >
            ♥ {story.likes}
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(story.id)}
            className={`font-title text-[10px] tracking-[1px] px-2.5 py-1 rounded-full border cursor-pointer ${
              story.saved
                ? 'bg-[#A8B58A] text-white border-[#A8B58A]'
                : 'bg-transparent text-[#923C45] border-[#B46A72]'
            }`}
          >
            {story.saved ? 'SAVED' : 'SAVE'}
          </button>

          <button
            type="button"
            onClick={() => onReadStory(story)}
            className="font-title text-[10px] tracking-[1.5px] px-3 py-1 rounded-full bg-[#B46A72] text-white border-0 cursor-pointer hover:bg-[#923C45]"
          >
            READ
          </button>
        </div>
      </div>
    </article>
  );
}

export default StoryCard;