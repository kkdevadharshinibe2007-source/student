import api from "./axiosConfig";

export const loginUser = async (email, password) => {
  const response = await api.post("/auth/login", {
    email: email,
    password: password,
  });

  return response.data;
};