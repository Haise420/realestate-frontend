// src/pages/RegisterPage.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register, login } from "../../api/auth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    cell_phone: "",
    address: "",
    city: "",
    postal_code: "",
    client_type: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      // 1. Registracija
      await register(form);

      // 2. Automatski login
      const data = await login(form.email, form.password);

      // 3. Sačuvaj tokene
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      // 4. Preusmeri korisnika
      navigate("/");

    } catch (err: any) {
      console.error("REGISTER ERROR:", err.response.data);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register</h2>

        <input
          name="email"
          placeholder="Email"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="first_name"
          placeholder="First name"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="last_name"
          placeholder="Last name"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="cell_phone"
          placeholder="Cell phone"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="address"
          placeholder="Address"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="postal_code"
          placeholder="Postal code"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="client_type"
          placeholder="Client type"
          style={styles.input}
          onChange={handleChange}
        />

        <button style={styles.button} onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
  },

  card: {
    width: "350px",
    padding: "20px",
    borderRadius: "10px",
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#28a745",
    color: "#fff",
    cursor: "pointer",
  },
};