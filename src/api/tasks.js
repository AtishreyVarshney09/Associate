// src/api/tasks.js
import axios from 'axios';

const API_BASE = 'https://myapp-backend.com/api'; // Flask serves API at /api

export const getTasks = () => axios.get(`${API_BASE}/tasks`);
export const addTask = (data) => axios.post(`${API_BASE}/tasks`, data);
export const updateTask = (id, data) => axios.put(`${API_BASE}/tasks/${id}`, data);
export const deleteTask = (id) => axios.delete(`${API_BASE}/tasks/${id}`);
