import axios from "axios";

const API = "http://localhost:5000/api/auth";

export interface User {
  id?: string;
  full_name: string;
  roll_no: string;
  age: number;
  role?: "user" | "admin";
  email?: string;
}

export interface LoginPayload {
  identifier: string; // Can be name or roll number
  password: string;
}

export interface SignupPayload {
  full_name: string;
  roll_no: string;
  age: number;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export const signupUser = async (payload: SignupPayload): Promise<AuthResponse> => {
  const res = await axios.post(`${API}/signup`, payload);
  
  // Store token and user data
  if (res.data.token) {
    localStorage.setItem("auth_token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  
  return res.data;
};

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const res = await axios.post(`${API}/login`, payload);
  
  // Store token and user data
  if (res.data.token) {
    localStorage.setItem("auth_token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  
  return res.data;
};

export const logoutUser = async () => {
  const token = localStorage.getItem("auth_token");
  
  try {
    await axios.post(
      `${API}/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } finally {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
  }
};

export const updateUserProfile = async (
  userId: string,
  payload: Partial<User>
): Promise<AuthResponse> => {
  const token = localStorage.getItem("auth_token");
  
  const res = await axios.put(`${API}/profile/${userId}`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  // Update stored user data
  if (res.data.user) {
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  
  return res.data;
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};