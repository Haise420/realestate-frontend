"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { getMe, logout } from "../../api/auth";

type User = {
  email: string;
  first_name?: string;
  last_name?: string;
  cell_phone?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  client_type?: string;
};

export default function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [form, setForm] = useState<User>({ email: "" });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [choices, setChoices] = useState<any>({});

  useEffect(() => {
    const fetchChoices = async () => {
      const res = await api.get("choices/");
      setChoices(res.data);
    };

    fetchChoices();
  }, []);


  const styles = {
  container: {
    minHeight: "100vh",
    background: "#f5f7fa",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "600px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
  },
  field: {
    display: "flex",
    flexDirection: "column" as const,
  },
  label: {
    marginBottom: "5px",
    fontSize: "14px",
    color: "#555",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
    background: "#f9f9f9",
  },
  inputActive: {
    background: "white",
    border: "1px solid rgb(37, 99, 235)",
  },
  actions: {
    marginTop: "25px",
    display: "flex",
    gap: "10px",
    flexWrap: "wrap" as const,
  },
  primaryBtn: {
    background: "#0070f3",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "#eee",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  dangerBtn: {
    background: "#e53935",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

  const renderField = (label: string, name: keyof User, disabledEmail = false) => (
  <div style={styles.field}>
  <label style={styles.label}>{label}</label>

  {name === "city" ? (
    <select
      name="city"
      value={(form.city as string) || ""}
      onChange={handleChange}
      disabled={!editing}
      style={{
        ...styles.input,
        ...(editing ? styles.inputActive : {}),
      }}
    >
      <option value="">-- Izaberite grad --</option>

      {Array.isArray(choices?.gradovi)
        ? choices.gradovi.map((opt: any) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))
        : Object.entries(choices?.gradovi || {}).map(([value, label]) => (
            <option key={value} value={value}>
              {label as string}
            </option>
          ))}
    </select>
  ) : (
    <input
      name={name}
      value={(form[name] as string) || ""}
      onChange={handleChange}
      disabled={!editing || disabledEmail}
      style={{
        ...styles.input,
        ...(editing && !disabledEmail ? styles.inputActive : {}),
      }}
    />
  )}
</div>
);

  useEffect(() => {
    getMe()
      .then((res) => {
        setUser(res.data);
        setForm(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

  const handleSave = async () => {
    try {
      await api.patch("/auth/me/", form);
      setUser(form);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Nema podataka</p>;

return (
  <div style={styles.container}>
    <div style={styles.card}>
      <h1 style={styles.title}>Profil</h1>

      <div style={styles.grid}>
        {renderField("Email", "email", true)}
        {renderField("Ime", "first_name")}
        {renderField("Prezime", "last_name")}
        {renderField("Telefon", "cell_phone")}
        {renderField("Adresa", "address")}
        {renderField("Grad", "city")}
        {renderField("Poštanski broj", "postal_code")}
        {renderField("Tip klijenta", "client_type")}
      </div>

      <div style={styles.actions}>
        {!editing ? (
          <button style={styles.primaryBtn} onClick={() => setEditing(true)}>
            Izmeni profil
          </button>
        ) : (
          <>
            <button style={styles.primaryBtn} onClick={handleSave}>
              Sačuvaj
            </button>
            <button style={styles.secondaryBtn} onClick={() => setEditing(false)}>
              Otkaži
            </button>
          </>
        )}

        <button style={styles.dangerBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  </div>
);
};
