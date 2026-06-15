import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoApi = {
  getAll: () => api.get('/todo'),
  getById: (id) => api.get(`/todo/${id}`),
  create: (todo) => api.post('/todo/create', todo),
  update: (id, todo) => api.put(`/todo/update/${id}`, todo),
  delete: (id) => api.delete(`/todo/delete/${id}`),
};

export default api;
