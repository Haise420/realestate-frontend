
import api from "./axios";

// REGISTER
export const register = async (data: any) => {
  console.log("REGISTER REQUEST:", data);

  const res = await api.post("auth/register/", data);

  console.log("REGISTER RESPONSE:", res.data);

  return res.data;
};

// LOGIN
export const login = async (email: string, password: string) => {
  const payload = {
    email: email.trim(),
    password: password.trim(),
  };

  console.log("LOGIN REQUEST:", payload);

  const res = await api.post("auth/login/", payload);

  console.log("LOGIN RESPONSE:", res.data);

  return res.data;
};

// GET trenutno ulogovan user
export const getMe = () => {
  return api.get("/auth/me/");
};

// LOGOUT
export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};
