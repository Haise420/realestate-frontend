
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import { login, googleAuth } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./LoginPage.module.css";
import authInterior from "../../assets/images/auth-interior.png";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { refreshAuth } = useAuth();

    const saveSession = async (data: any) => {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);

        await refreshAuth();
        navigate("/");
    };

    const handleLogin = async () => {
        if (!email.trim() || !password) {
            setError("Unesite email adresu i lozinku.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await login(email, password);
            await saveSession(data);

        } catch (err: any) {
            const response = err.response?.data;

            if (response?.code === "email_not_verified") {
                navigate("/potvrda-email", {
                    state: { email },
                });
                return;
            }

            setError(
                response?.detail ||
                "Neispravna email adresa ili lozinka."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSuccess = async (credentialResponse: any) => {
        if (!credentialResponse.credential) {
            setError("Google prijava nije uspela.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await googleAuth(
                credentialResponse.credential
            );

            await saveSession(data);

        } catch (err: any) {
            const response = err.response?.data;

            if (response?.code === "account_exists") {
                setError(
                    "Nalog sa ovom email adresom već postoji. Prijavite se email adresom i lozinkom."
                );
            } else {
                setError(
                    response?.detail ||
                    "Greška prilikom Google prijave."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <section className={styles.authPanel}>

                    <button
                        className={styles.closeButton}
                        onClick={() => navigate("/")}
                        aria-label="Zatvori"
                    >
                        ×
                    </button>

                    <div className={styles.content}>

                        <div className={styles.heading}>
                            <h1>Dobro došli nazad</h1>

                            <p>
                                Prijavite se na svoj nalog i nastavite
                                da pronalazite nekretnine.
                            </p>
                        </div>

                        <div className={styles.form}>

                            <label htmlFor="email">
                                Email adresa
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Unesite email adresu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                            />

                            <div className={styles.passwordHeader}>
                                <label htmlFor="password">
                                    Lozinka
                                </label>

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate("/zaboravljena-lozinka")
                                    }
                                >
                                    Zaboravili ste lozinku?
                                </button>
                            </div>

                            <input
                                id="password"
                                type="password"
                                placeholder="Unesite lozinku"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                autoComplete="current-password"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleLogin();
                                    }
                                }}
                            />

                            {error && (
                                <div className={styles.error}>
                                    {error}
                                </div>
                            )}

                            <button
                                type="button"
                                className={styles.submitButton}
                                onClick={handleLogin}
                                disabled={loading}
                            >
                                {loading
                                    ? "Prijavljivanje..."
                                    : "Prijavite se"}
                            </button>

                            <div className={styles.divider}>
                                <span />
                                <p>ili nastavite pomoću</p>
                                <span />
                            </div>

                            <div className={styles.googleButton}>
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={() =>
                                        setError(
                                            "Google prijava nije uspela."
                                        )
                                    }
                                    theme="outline"
                                    size="large"
                                    shape="rectangular"
                                    text="continue_with"
                                    width="100%"
                                />
                            </div>

                            <p className={styles.registerText}>
                                Nemate nalog?{" "}
                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate("/registracija")
                                    }
                                >
                                    Napravite nalog
                                </button>
                            </p>

                        </div>
                    </div>
                </section>

               <aside
                        className={styles.imagePanel}
                        style={{ backgroundImage: `url(${authInterior})` }}
                    >
                    
                </aside>
            </main>
        </>
    );
}
