
import { useState } from "react";

export default function PasswordSettings() {
    const [form, setForm] = useState({
        current_password: "",
        new_password: "",
        confirm_password: "",
    });

    const [showPasswords, setShowPasswords] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value,
        }));

        setError("");
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!form.current_password || !form.new_password || !form.confirm_password) {
            setError("Popunite sva polja.");
            return;
        }

        if (form.new_password.length < 8) {
            setError("Nova lozinka mora imati najmanje 8 karaktera.");
            return;
        }

        if (form.new_password !== form.confirm_password) {
            setError("Nove lozinke se ne podudaraju.");
            return;
        }

        setError(
            "Promena lozinke još nije povezana sa backend endpointom."
        );
    };

    return (
        <section className="settings-card">
            <div className="settings-card-header">
                <div>
                    <h2>Promena lozinke</h2>
                    <p>
                        Redovno ažurirajte lozinku radi bezbednosti naloga.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="settings-password-fields">
                    <label>
                        Trenutna lozinka
                        <input
                            type={showPasswords ? "text" : "password"}
                            name="current_password"
                            value={form.current_password}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </label>

                    <label>
                        Nova lozinka
                        <input
                            type={showPasswords ? "text" : "password"}
                            name="new_password"
                            value={form.new_password}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </label>

                    <label>
                        Potvrda nove lozinke
                        <input
                            type={showPasswords ? "text" : "password"}
                            name="confirm_password"
                            value={form.confirm_password}
                            onChange={handleChange}
                            autoComplete="new-password"
                        />
                    </label>
                </div>

                <label className="password-visibility">
                    <input
                        type="checkbox"
                        checked={showPasswords}
                        onChange={(event) =>
                            setShowPasswords(event.target.checked)
                        }
                    />
                    Prikaži lozinke
                </label>

                {error && (
                    <p className="settings-error">{error}</p>
                )}

                <div className="settings-card-footer">
                    <span />
                    <button type="submit">
                        Promeni lozinku
                    </button>
                </div>
            </form>
        </section>
    );
}
