import axios from "./axiosConfig";

export const loginUser = async (credentials) => {
  const response = await axios.post("/auth/login", credentials);
  return response.data; // expected: { user, token }
};

export const sendOtp = async (email) => {
  return axios.post("/auth/forgot-password", email);  // Step 1
};

export const resetPassword = async (data) => {
  return axios.post("/auth/reset-password", data);  // Step 2
};

export const registerUser = async (data) => {
  return axios.post("/auth/register", data);
};