import React, { useState, useEffect } from 'react';
import { getNotes, addNote, deleteNote, updateNote } from './api';
import "./App.css";

function App() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        const res = await getNotes();
        setNotes(res.data);
    };

    const handleAdd = async () => {
        if (!title || !content) return;
        const res = await addNote({ title, content });
        setNotes([...notes, res.data]);
        setTitle("");
        setContent("");
    };

    const handleDelete = async (id) => {
        await deleteNote(id);
        setNotes(notes.filter((n) => n.id !== id));
    };

    const handleUpdate = async () => {
        const res = await updateNote(editId, { title, content });
        setNotes(notes.map((n) => (n.id === editId ? res.data : n)));
        setEditId(null); // ✅ fixed
        setTitle("");
        setContent("");
    };

    const startEdit = (note) => {
        setEditId(note.id);
        setTitle(note.title);
        setContent(note.content);
    };

    return (
        <div className="app">
            <h1 className="title">Notes</h1>

            <div className="note-input">
                <input
                    type="text"
                    placeholder="Enter title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    placeholder="Enter content..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                {editId ? (
                    <button className="btn update" onClick={handleUpdate}>
                         Update Note
                    </button>
                ) : (
                    <button className="btn add" onClick={handleAdd}>
                         Add Note
                    </button>
                )}
            </div>

            <div className="notes-list">
                {notes.map((note) => (
                    <div key={note.id} className="note-card">
                        <h2>{note.title}</h2>
                        <p>{note.content}</p>
                        <div className="actions">
                            <button className="btn edit" onClick={() => startEdit(note)}>Edit</button>
                            <button className="btn delete" onClick={() => handleDelete(note.id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
