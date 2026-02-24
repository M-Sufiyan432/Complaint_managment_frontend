import api from './api';

export const userService = {
  async getUserDetails() {
    const response = await api.get('/user/details');
    return response.data;
  },

  async updateOnboardingStage(stage) {
    await api.patch('/user/onboarding', { stage });
  },
async uploadProfileImage(formData) {
  const response = await api.post(
    "/user/profile",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
},
async changePassword(data) {
  console.log("Calling URL:", api.defaults.baseURL + "/change-password");
  const response = await api.post("/change-password", data);
  return response.data;
},

async setPassword(data){
  const response = await api.post("/set-password",data);
  return response.data;
},
};
