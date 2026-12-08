function StoryCard({ story, index, onToggleBookmark, onToggleLike, onSelectStory }) {
  return (
    <div className="flex items-start justify-between gap-2 mb-4">
      <div className="flex gap-2.5">
        <span className="font-editorial font-black text-2xl text-[#B46A72] leading-none">
          {index + 1}
        </span>

        <div>
          {/* Author Row */}
          <div className="flex items-center gap-2 mb-1">
            <span className="w-5 h-5 rounded-full bg-gradient-to-b from-[#bfe6ff] to-[#8ab946] inline-block"></span>
            <span className="text-[10px] font-medium text-[#222]">{story.author}</span>
            <span className="text-[9px] text-gray-500">{story.timeAgo}</span>
          </div>

          {/* Clickable Story Title */}
          <button
            type="button"
            onClick={() => onSelectStory(story)}
            className="text-left font-title text-[10px] leading-snug text-[#B46A72] tracking-[1px] hover:underline mb-2 block cursor-pointer"
          >
            {story.title}
          </button>

          {/* Interactive Bookmark & Heart Buttons */}
          <div className="flex items-center gap-3 text-xs text-[#B46A72]">
            <button
              type="button"
              onClick={() => onToggleBookmark(story.id)}
              className="cursor-pointer"
              title="Bookmark story"
            >
              {story.bookmarked ? '🔖 Saved' : '📑 Save'}
            </button>

            <button
              type="button"
              onClick={() => onToggleLike(story.id)}
              className="cursor-pointer"
              title="Like story"
            >
              {story.liked ? '♥ Liked' : '♡ Like'}
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnail Image */}
      <button
        type="button"
        onClick={() => onSelectStory(story)}
        className="flex-shrink-0 cursor-pointer"
      >
        <img
          src={story.image}
          alt={story.title}
          className="w-28 h-20 object-cover rounded"
        />
      </button>
    </div>
  );
}

export default StoryCard;