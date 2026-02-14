import api from './api';

export const complaintService = {
  async createComplaint(data) {
    const response = await api.post('/complaints', data);
    return response.data;
  },

  async getComplaints() {
    const response = await api.get('/complaints/getComplaints');
    return response.data;
  },

  async getComplaintById(id) {
    const response = await api.get(`/complaints/${id}`);
    return response.data;
  },

  async getComplaintMetrics(id) {
    const response = await api.get(`/complaints/${id}/metrics`);
    return response.data;
  }
};