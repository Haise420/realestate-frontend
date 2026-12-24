
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./EmailVerificationPage.module.css";
import authInterior from "../../assets/images/auth-interior.png";

// Kasnije ćemo povezati sa backend OTP endpointima.
const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 60;

export default function EmailVerificationPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const [code, setCode] = useState<string[]>(Array(OTP_LENGTH).fill(""));
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [countdown, setCountdown] = useState(RESEND_COOLDOWN);

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (countdown <= 0) return;

        const timer = window.setTimeout(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => window.clearTimeout(timer);
    }, [countdown]);

    const handleCodeChange = (value: string, index: number) => {
        const digit = value.replace(/\D/g, "").slice(-1);

        const updatedCode = [...code];
        updatedCode[index] = digit;

        setCode(updatedCode);
        setError("");

        if (digit && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();

        const pastedCode = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, OTP_LENGTH);

        if (!pastedCode) return;

        const updatedCode = Array(OTP_LENGTH).fill("");

        pastedCode.split("").forEach((digit, index) => {
            updatedCode[index] = digit;
        });

        setCode(updatedCode);
        setError("");

        const nextIndex = Math.min(pastedCode.length, OTP_LENGTH - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleSubmit = async () => {
        const verificationCode = code.join("");

        if (verificationCode.length !== OTP_LENGTH) {
            setError("Unesite svih šest cifara koda.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            // TODO: Povezati sa backend endpointom za potvrdu OTP koda.
            console.log("VERIFY EMAIL:", {
                email,
                code: verificationCode,
            });

        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                "Kod nije ispravan ili je istekao."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (countdown > 0 || resendLoading) return;

        try {
            setResendLoading(true);
            setError("");

            // TODO: Povezati sa backend endpointom za ponovno slanje koda.
            console.log("RESEND CODE:", email);

            setCode(Array(OTP_LENGTH).fill(""));
            setCountdown(RESEND_COOLDOWN);
            inputRefs.current[0]?.focus();

        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                "Nije moguće poslati novi kod."
            );
        } finally {
            setResendLoading(false);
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
                            <h1>Potvrdite email adresu</h1>

                            <p>
                                Poslali smo vam šestocifreni kod za
                                potvrdu email adrese.
                            </p>
                        </div>

                        <div className={styles.form}>

                            <div className={styles.emailInfo}>
                                <span>Kod je poslat na</span>
                                <strong>{email || "vašu email adresu"}</strong>
                            </div>

                            <label>Verifikacioni kod</label>

                            <div className={styles.otpContainer}>
                                {code.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(element) => {
                                            inputRefs.current[index] = element;
                                        }}
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) =>
                                            handleCodeChange(
                                                e.target.value,
                                                index
                                            )
                                        }
                                        onKeyDown={(e) =>
                                            handleKeyDown(e, index)
                                        }
                                        onPaste={handlePaste}
                                        aria-label={`Cifra ${index + 1}`}
                                    />
                                ))}
                            </div>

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
                                    ? "Potvrđivanje..."
                                    : "Potvrdite email"}
                            </button>

                            <div className={styles.resendSection}>
                                <p>Niste dobili kod?</p>

                                <button
                                    type="button"
                                    onClick={handleResend}
                                    disabled={countdown > 0 || resendLoading}
                                >
                                    {resendLoading
                                        ? "Slanje..."
                                        : countdown > 0
                                            ? `Pošaljite ponovo za ${countdown}s`
                                            : "Pošaljite novi kod"}
                                </button>
                            </div>

                            <p className={styles.backText}>
                                Pogrešna email adresa?{" "}
                                <button
                                    type="button"
                                    onClick={() => navigate("/registracija")}
                                >
                                    Vratite se na registraciju
                                </button>
                            </p>

                        </div>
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
