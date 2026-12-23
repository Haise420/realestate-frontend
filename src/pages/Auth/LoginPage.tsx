import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./LoginPage.module.css";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    const { refreshAuth } = useAuth();

    const handleLogin = async () => {
        try {
            const data = await login(email, password);

            localStorage.setItem(
                "access",
                data.access
            );

            localStorage.setItem(
                "refresh",
                data.refresh
            );

            await refreshAuth();

            navigate("/");
        } catch (err) {
            console.error("LOGIN ERROR:", err);
        }
    };

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <section className={styles.card}>
                    <h1>Prijavite se</h1>

                    <p className={styles.subtitle}>
                        Prijavite se na svoj nalog.
                    </p>

                    <div className={styles.form}>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                        <input
                            type="password"
                            placeholder="Lozinka"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                        <button
                            type="button"
                            onClick={handleLogin}
                        >
                            Prijavi se
                        </button>

                        <button
                            type="button"
                            className={styles.registerButton}
                            onClick={() =>
                                navigate("/registracija")
                            }
                        >
                            Napravite nalog
                        </button>
                    </div>
                </section>
            </main>
        </>
    );
}