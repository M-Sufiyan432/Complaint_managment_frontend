import api, { setAccessToken } from './api';

export const authService = {
  async login(data) {
    const res = await api.post('/login', data);
    setAccessToken(res.data.accessToken);
    return res.data;
  },

  async register(data) {
    const res = await api.post('/register', data);
    setAccessToken(res.data.accessToken);
    // setLoading(false)
    return res.data;
  },

  async logout() {
    await api.post('/logout'); // clears refresh cookie
    setAccessToken(null);
  }
};
