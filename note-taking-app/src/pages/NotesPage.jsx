import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import NoteCard from "../components/NoteCard.jsx";
import NoteEditor from "../components/NoteEditor.jsx";
import api from "../utils/api.js";

// Background animation component
const BackgroundShapes = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden">
    <motion.div
      className="w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute -top-20 -left-20"
      animate={{ x: [0, 50, -50, 0], y: [0, 30, -30, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute top-40 right-0"
      animate={{ x: [0, -60, 60, 0], y: [0, -40, 40, 0] }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute bottom-20 left-1/3"
      animate={{ x: [0, 40, -40, 0], y: [0, 20, -20, 0] }}
      transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

const NotesPage = () => {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data } = await api.get("/notes");
        setNotes(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotes();
  }, []);

  const handleSaveNote = async (note) => {
    try {
      if (note._id) {
        const { data } = await api.put(`/notes/${note._id}`, note);
        setNotes((prev) =>
          prev.map((n) => (n._id === note._id ? data : n))
        );
        setEditNote(null);
      } else {
        const { data } = await api.post("/notes", note);
        setNotes((prev) => [...prev, data]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative min-h-screen p-6 flex flex-col items-center">
      {/* Background Animation */}
      <BackgroundShapes />

      <h1 className="text-3xl font-bold mb-6 text-center relative z-10 text-gray-800">
        My Notes
      </h1>

      <NoteEditor
        onSave={handleSaveNote}
        editNote={editNote}
        onCancel={() => setEditNote(null)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10 w-full max-w-6xl">
        {notes.length > 0 ? (
          notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={setEditNote}
              onDelete={handleDeleteNote}
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No notes yet. Start writing!
          </p>
        )}
      </div>
    </div>
  );
};

export default NotesPage;
