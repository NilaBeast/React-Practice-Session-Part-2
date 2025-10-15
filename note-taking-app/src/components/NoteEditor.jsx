import React, { useState, useEffect } from "react";

const NoteEditor = ({ onSave, editNote, onCancel }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
      setTags(editNote.tags ? editNote.tags.join(", ") : "");
    }
  }, [editNote]);

  const handleSave = () => {
    if (!title || !content) return;
    const tagsArray = tags.split(",").map((t) => t.trim()).filter(Boolean);
    onSave({ ...editNote, title, content, tags: tagsArray });
    setTitle("");
    setContent("");
    setTags("");
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setTags("");
    if (onCancel) onCancel();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8 w-full max-w-3xl mx-auto flex flex-col gap-4">
      <input
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
      />
      <input
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <div className="flex gap-3">
        <button
          className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600"
          onClick={handleSave}
        >
          {editNote ? "Update Note" : "Add Note"}
        </button>
        {editNote && (
          <button
            className="bg-gray-200 px-5 py-2 rounded hover:bg-gray-300"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
