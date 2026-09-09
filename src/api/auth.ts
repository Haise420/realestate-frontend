import api from "./axios";
import axios from "axios";

// 📝 REGISTER
export const register = async (data: any) => {
  console.log("REGISTER REQUEST:", data);

  const res = await api.post("auth/register/", data);

  console.log("REGISTER RESPONSE:", res.data);

  return res.data;
};



export const login = async (email: string, password: string) => {
  const payload = {
    email: email.trim(),
    password: password.trim(),
  };

  console.log("LOGIN REQUEST:", payload);

  // ❗ direktno axios, bez interceptora
  const res = await axios.post(
    "http://127.0.0.1:8000/api/auth/login/",
    payload,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  console.log("LOGIN RESPONSE:", res.data);

  return res.data;
};

// GET trenutno ulogovan user
export const getMe = () => {
  return api.get("/auth/me/");
};

// logout (frontend-only)
export const logout = () => {
  // frontend-only logout: clear tokens and navigate to home
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");


};