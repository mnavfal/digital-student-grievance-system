import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile')
};

export const complaintService = {
  create: (data) => api.post('/complaints', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getMyComplaints: () => api.get('/complaints/my-complaints'),
  getAssignedComplaints: () => api.get('/complaints/assigned'),
  getAllComplaints: (queryParams = '') => api.get(`/complaints/all${queryParams ? '?' + queryParams : ''}`),
  getComplaintById: (id) => api.get(`/complaints/${id}`),
  updateStatus: (id, status) => api.put(`/complaints/${id}/status`, { status }),
  resolveComplaint: (id, data) => api.put(`/complaints/${id}/resolve`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAnalytics: () => api.get('/complaints/analytics'),
  getAllFeedbacks: () => api.get('/feedback/all')
};

export const tagService = {
  getAll: () => api.get('/tags'),
  create: (data) => api.post('/tags', data),
  update: (id, data) => api.put(`/tags/${id}`, data),
  delete: (id) => api.delete(`/tags/${id}`)
};

export const feedbackService = {
  create: (data) => api.post('/feedback', data),
  getByComplaint: (complaintId) => api.get(`/feedback/complaint/${complaintId}`),
  getAll: () => api.get('/feedback/all')
};

export const userService = {
  getOfficers: () => api.get('/users/officers'),
  getStudents: () => api.get('/users/students'),
  getStats: () => api.get('/users/stats')
};

export default api;
