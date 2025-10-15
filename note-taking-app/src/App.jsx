import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NotesPage from "./pages/NotesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/notes" />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/notes" />} />

        {/* Protected Route → NotesPage will use NoteCard + NoteEditor */}
        <Route path="/notes" element={user ? <NotesPage /> : <Navigate to="/login" />} />

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to={user ? "/notes" : "/login"} />} />
      </Routes>
    </Router>
  );
};

export default App;
