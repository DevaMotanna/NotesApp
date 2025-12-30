import { Archive, Pin, Trash2 } from "lucide-react";

const NoteCard = ({ note, onUpdate }) => {
  const { title, description, tags = [], pinned, archived } = note;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 relative">
      {/* Pin Indicator */}
      {pinned && (
        <span className="absolute top-2 right-2 text-yellow-500">
          📌
        </span>
      )}

      {/* Title */}
      <h3 className="font-semibold text-lg mb-1 line-clamp-1">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
        {description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between items-center mt-2">
        <button
          onClick={() => onUpdate("pinned")}
          className={`flex items-center gap-1 text-xs px-2 py-1 border rounded 
            hover:bg-gray-100 ${
              pinned && "bg-yellow-50 border-yellow-400 text-yellow-700"
            }`}
        >
          <Pin size={14} />
          {pinned ? "Unpin" : "Pin"}
        </button>

        <button
          onClick={() => onUpdate("archived")}
          className={`flex items-center gap-1 text-xs px-2 py-1 border rounded 
            hover:bg-gray-100 ${
              archived && "bg-blue-50 border-blue-400 text-blue-700"
            }`}
        >
          <Archive size={14} />
          {archived ? "Restore" : "Archive"}
        </button>

        <button
          onClick={() => onUpdate("trashed")}
          className="flex items-center gap-1 text-xs px-2 py-1 border rounded 
            hover:bg-red-100 text-red-600 border-red-300"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
