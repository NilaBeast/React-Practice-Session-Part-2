import React from "react";

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="relative p-4 rounded-lg shadow-md bg-gradient-to-br from-yellow-50 to-yellow-100 hover:shadow-xl transition-shadow duration-300">
      <h2 className="font-semibold text-lg mb-2 line-clamp-1">{note.title}</h2>
      <p className="text-gray-700 mb-2 line-clamp-3">{note.content}</p>

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {note.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 bg-blue-200 text-blue-800 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 mb-2">
        {new Date(note.createdAt).toLocaleString()}
      </p>

      {/* Action Buttons */}
      <div className="absolute top-2 right-2 flex gap-1 hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => onEdit(note)}
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 text-xs"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-xs"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
