import axios from "axios";

const API_BASE = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE,
});

// --- Token helpers ---
function getAccess(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

function getRefresh(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("refresh_token");
}

export function setTokens(access: string, refresh: string) {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
}

export function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

export function isLoggedIn(): boolean {
  return !!getAccess();
}

// --- Interceptor: attach JWT & handle 401 ---
api.interceptors.request.use((config) => {
  const token = getAccess();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refresh = getRefresh();
      if (refresh) {
        try {
          const { data } = await axios.post(`${API_BASE}/user/api/token/refresh/`, {
            refresh,
          });
          setTokens(data.access, data.refresh || refresh);
          originalRequest.headers.Authorization = `Bearer ${data.access}`;
          return api(originalRequest);
        } catch {
          clearTokens();
          if (typeof window !== "undefined") window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

// ===================== Auth =====================
export async function signup(email: string, password: string, password1: string) {
  const { data } = await api.post("/user/api/v1/signup", { email, password, password1 });
  return data;
}

export async function login(email: string, password: string) {
  const { data } = await api.post("/user/api/token/", { email, password });
  setTokens(data.access, data.refresh);
  return data;
}

// ===================== Profiles =====================
export interface ProfileData {
  user: number;
  avatar: string | null;
  name: string | null;
  username: string | null;
  bio: string;
  gender: string;
  age: number;
  likes: number;
}

export async function getAllProfiles(): Promise<ProfileData[]> {
  const { data } = await api.get("/user/api/v1/profile/");
  return data;
}

export async function getProfile(pk: number): Promise<ProfileData> {
  const { data } = await api.get(`/user/api/v1/profile/${pk}`);
  return data;
}



export async function updateProfile(pk: number, formData: FormData) {
  const { data } = await api.patch(`/user/api/v1/profile/${pk}`, formData);
  return data;
}

// ===================== Likes =====================
export async function addLike(pk: number): Promise<number> {
  const { data } = await api.get(`/user/api/v1/profile/${pk}/likes`);
  return data;
}

export async function reduceLike(pk: number): Promise<number> {
  const { data } = await api.get(`/user/api/v1/profile/${pk}/reducelikes`);
  return data;
}

// ===================== Preferences =====================
export interface PreferenceData {
  profile: number;
  hobbies: Record<string, unknown>;
  job: string;
  city: string;
  country: string;
}

export async function getPreference(id?: number): Promise<{ hobbies: PreferenceData[] } | PreferenceData> {
  const url = id ? `/user/api/v1/prefrence/${id}` : "/user/api/v1/prefrence";
  const { data } = await api.get(url);
  return data;
}

export async function createPreference(payload: Partial<PreferenceData>) {
  const { data } = await api.post("/user/api/v1/prefrence", payload);
  return data;
}

export async function updatePreference(id: number, payload: Partial<PreferenceData>) {
  const { data } = await api.put(`/user/api/v1/prefrence/${id}`, payload);
  return data;
}

// ===================== Current User =====================
export interface UserData {
  id: number;
  email: string;
}

export async function getCurrentUser(): Promise<UserData> {
  const { data } = await api.get("/user/api/v1/");
  return data;
}

export async function getUserById(id: number): Promise<UserData> {
  const { data } = await api.get(`/user/api/v1/${id}/`);
  return data;
}

export default api;
