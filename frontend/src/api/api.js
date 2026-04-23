import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getLeads = (params) => API.get('/leads', { params });
export const createLead = (data) => API.post('/leads', data);
export const updateLead = (id, data) => API.put(`/leads/${id}`, data);
export const deleteLead = (id) => API.delete(`/leads/${id}`);
export const addNote = (id, text) => API.post(`/leads/${id}/notes`, { text });
export const deleteNote = (id, noteId) => API.delete(`/leads/${id}/notes/${noteId}`);