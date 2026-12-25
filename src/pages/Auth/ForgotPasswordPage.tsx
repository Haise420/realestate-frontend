
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./LoginPage.module.css";
import authInterior from "../../assets/images/auth-interior.png";

export default function ForgotPasswordPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async () => {
        if (!email.trim()) {
            setError("Unesite email adresu.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Unesite ispravnu email adresu.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/auth/forgot-password/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email.trim().toLowerCase(),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "Došlo je do greške. Pokušajte ponovo."
                );
            }

            setSuccess(true);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Došlo je do greške. Pokušajte ponovo."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar introFinished={true} config={marketplaceNavbar} />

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
                        {!success ? (
                            <>
                                <div className={styles.heading}>
                                    <h1>Zaboravili ste lozinku?</h1>
                                    <p>
                                        Unesite email adresu povezanu sa vašim
                                        nalogom. Poslaćemo vam instrukcije za
                                        postavljanje nove lozinke.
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
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleSubmit();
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
                                        onClick={handleSubmit}
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Slanje..."
                                            : "Pošaljite instrukcije"}
                                    </button>

                                    <p className={styles.registerText}>
                                        Setili ste se lozinke?{" "}
                                        <button
                                            type="button"
                                            onClick={() => navigate("/login")}
                                        >
                                            Prijavite se
                                        </button>
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={styles.heading}>
                                    <h1>Proverite svoj email</h1>
                                    <p>
                                        Ako nalog sa adresom{" "}
                                        <strong>{email}</strong> postoji,
                                        poslali smo vam instrukcije za
                                        resetovanje lozinke.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.submitButton}
                                    onClick={() => navigate("/login")}
                                >
                                    Nazad na prijavu
                                </button>
                            </>
                        )}
                    </div>
                </section>

                <aside
                    className={styles.imagePanel}
                    style={{ backgroundImage: `url(${authInterior})` }}
                />
            </main>
        </>
    );
}
