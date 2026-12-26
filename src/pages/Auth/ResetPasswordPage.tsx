
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./LoginPage.module.css";
import authInterior from "../../assets/images/auth-interior.png";

import { resetPassword } from "../../api/auth";

export default function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const uid = searchParams.get("uid") || "";
    const token = searchParams.get("token") || "";

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async () => {
        setError("");

        if (!uid || !token) {
            setError(
                "Link za resetovanje lozinke nije ispravan ili je nepotpun."
            );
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
            setError("Lozinke se ne poklapaju.");
            return;
        }

        try {
            setLoading(true);

            await resetPassword({
                uid,
                token,
                new_password: password,
            });

            setSuccess(true);
            setPassword("");
            setConfirmPassword("");

        } catch (err: any) {
            const data = err.response?.data;

            setError(
                data?.detail ||
                data?.new_password?.[0] ||
                "Link za resetovanje lozinke nije ispravan ili je istekao."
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
                                    <h1>Postavite novu lozinku</h1>

                                    <p>
                                        Unesite novu lozinku za svoj nalog
                                        i potvrdite je u drugom polju.
                                    </p>
                                </div>

                                <div className={styles.form}>
                                    <label htmlFor="password">
                                        Nova lozinka
                                    </label>

                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="Unesite novu lozinku"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        autoComplete="new-password"
                                    />

                                    <label htmlFor="confirmPassword">
                                        Ponovite novu lozinku
                                    </label>

                                    <input
                                        id="confirmPassword"
                                        type="password"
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
                                            ? "Menjanje lozinke..."
                                            : "Promeni lozinku"}
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={styles.heading}>
                                    <h1>Lozinka je promenjena!</h1>

                                    <p>
                                        Vaša lozinka je uspešno promenjena.
                                        Sada možete da se prijavite na svoj
                                        nalog koristeći novu lozinku.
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
                    style={{
                        backgroundImage: `url(${authInterior})`,
                    }}
                />
            </main>
        </>
    );
}
