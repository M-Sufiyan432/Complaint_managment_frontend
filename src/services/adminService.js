import api from './api';

export const adminService = {
  async getAllComplaints() {
    const response = await api.get('/admin/complaints');
    return response.data;
  },

  async getAllUsers() {
    const response = await api.get('/admin/users');
    return response.data;
  },
  async updateComplaintStatus(id, data) {
    //  console.log('FULL URL →', api.defaults.baseURL + `/admin/complaints/${id}/status`)
    const response = await api.patch(`/admin/complaints/${id}/status`, data);
    return response.data;
  },

};
