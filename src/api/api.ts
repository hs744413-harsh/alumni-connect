import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
  register: (email: string, password: string) =>
    api.post("/auth/register", { email, password }),
};

// Alumni
export const alumniApi = {
  getAll: () => api.get("/alumni"),
  search: (query: string) => api.post("/alumni/search", { query }),
};

// Jobs
export const jobsApi = {
  getAll: () => api.get("/jobs"),
};

// Events
export const eventsApi = {
  getAll: () => api.get("/events"),
};

// Chat
export const chatApi = {
  send: (message: string) => api.post("/chat", { message }),
};

// Resume
export const resumeApi = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/resume/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  analyze: () => api.get("/resume/analyze"),
  jobMatch: () => api.get("/resume/job-match"),
};

// Career
export const careerApi = {
  getAdvice: (skills: string[]) => api.post("/career/advice", { skills }),
};

// Mentor
export const mentorApi = {
  find: (skills: string[]) => api.post("/alumni/mentor", { skills }),
};

export default api;
