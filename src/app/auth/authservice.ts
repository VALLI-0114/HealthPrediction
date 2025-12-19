import axios from "axios";

const API = "http://localhost:5000";

export const signupUser = async (payload: any) => {
  const res = await axios.post(`${API}/signup`, payload);
  return res.data;
};

export const loginUser = async (payload: any) => {
  const res = await axios.post(`${API}/login`, payload);
  return res.data;
};
