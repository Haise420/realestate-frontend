
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./LoginPage.module.css";
import authInterior from "../../assets/images/auth-interior.png";

export default function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const uid = searchParams.get("uid");
    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async () => {
        setError("");

        if (!uid || !token) {
            setError("Link za resetovanje lozinke nije ispravan.");
            return;
        }

        if (!password || !confirmPassword) {
            setError("Popunite oba polja za lozinku.");
            return;
        }

        if (password.length < 8) {
            setError("Lozinka mora imati najmanje 8 karaktera.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Lozinke se ne podudaraju.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/auth/reset-password/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    uid,
                    token,
                    new_password: password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail ||
                    "Link je neispravan ili je istekao."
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
                                    <h1>Nova lozinka</h1>
                                    <p>
                                        Postavite novu lozinku za vaš
                                        NadjiGajbu nalog.
                                    </p>
                                </div>

                                <div className={styles.form}>
                                    <label htmlFor="password">
                                        Nova lozinka
                                    </label>

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Unesite novu lozinku"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        autoComplete="new-password"
                                    />

                                    <div className={styles.passwordHeader}>
                                        <label htmlFor="confirmPassword">
                                            Potvrdite lozinku
                                        </label>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                        >
                                            {showPassword
                                                ? "Sakrij lozinku"
                                                : "Prikaži lozinku"}
                                        </button>
                                    </div>

                                    <input
                                        id="confirmPassword"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Ponovite novu lozinku"
                                        value={confirmPassword}
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        autoComplete="new-password"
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
                                            ? "Čuvanje..."
                                            : "Promenite lozinku"}
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={styles.heading}>
                                    <h1>Lozinka je promenjena</h1>
                                    <p>
                                        Vaša lozinka je uspešno promenjena.
                                        Sada možete da se prijavite koristeći
                                        novu lozinku.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.submitButton}
                                    onClick={() => navigate("/login")}
                                >
                                    Prijavite se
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
