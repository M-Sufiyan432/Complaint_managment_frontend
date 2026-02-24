import axios from "axios";
// import { serverUrl } from "../../config/serverUrl";
const API_BASE_URL = import.meta.env.Server_Url || "https://complaint-management-system-uh7r.onrender.com/"
console.log("Api_BASe_URl",API_BASE_URL);

// console.log("Lets test");


const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, 
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
  // console.log("setAccessToken",accessToken);
  
};

export const clearAccessToken = () => {
  accessToken = null;
};

// api.interceptors.request.use((config) => {
//   console.log("Authorization header:", config.headers.Authorization);
//   return config;
// });

// Attach access token to every request
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const skipRefreshRoutes = [
      "/login",
      "/register",
      "/refresh",
      "/change-password" // ✅ ADD THIS
    ];

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !skipRefreshRoutes.some((r) =>
        originalRequest.url.includes(r)
      )
    ) {
      originalRequest._retry = true;

      try {
        const res = await api.get("/refresh");
        setAccessToken(res.data.accessToken);

        originalRequest.headers.Authorization =
          `Bearer ${res.data.accessToken}`;

        return api(originalRequest);
      } catch {
        clearAccessToken();
        
      }
    }

    return Promise.reject(error);
  }
);


export default api;
