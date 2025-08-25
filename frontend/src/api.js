import axios from 'axios';

const API_URL = "http://127.0.0.1:8000/notes";

export const getNotes = () => axios.get(API_URL);
export const addNote = (note) => axios.post(API_URL, note);
export const deleteNote = (id) => axios.delete(`${API_URL}/${id}`);
export const updateNote = (id, note) => axios.put(`${API_URL}/${id}`,note);
