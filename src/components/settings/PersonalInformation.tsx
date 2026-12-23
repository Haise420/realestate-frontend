
import { useEffect, useState } from "react";
import api from "../../api/axios";
import type { User } from "../../types/user";

interface Choice {
    value: string;
    label: string;
}

interface Props {
    user: User;
    choices: {
        gradovi?: Choice[] | Record<string, string>;
    };
    onUpdate: (user: User) => void;
}

export default function PersonalInformation({
    user,
    choices,
    onUpdate,
}: Props) {
    const [form, setForm] = useState({
        email: user.email,
        first_name: user.first_name ?? "",
        last_name: user.last_name ?? "",
        cell_phone: user.cell_phone ?? "",
        address: user.address ?? "",
        city: user.city ?? "",
        postal_code: user.postal_code ?? "",
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        setForm({
            email: user.email,
            first_name: user.first_name ?? "",
            last_name: user.last_name ?? "",
            cell_phone: user.cell_phone ?? "",
            address: user.address ?? "",
            city: user.city ?? "",
            postal_code: user.postal_code ?? "",
        });
    }, [user]);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value,
        }));

        setSuccess(false);
        setError("");
    };

    const handleSave = async () => {
        setSaving(true);
        setError("");
        setSuccess(false);

        try {
            const response = await api.patch("/auth/me/", form);
            const updatedUser = {
                ...user,
                ...(response.data ?? form),
            };

            onUpdate(updatedUser);
            setSuccess(true);
        } catch (error: any) {
            console.error("Greška pri čuvanju profila:", error);

            const data = error.response?.data;

            setError(
                data?.detail ||
                Object.values(data ?? {})
                    .flat()
                    .join(" ") ||
                "Greška pri čuvanju podataka."
            );
        } finally {
            setSaving(false);
        }
    };

    const cityOptions = Array.isArray(choices.gradovi)
        ? choices.gradovi
        : Object.entries(choices.gradovi ?? {}).map(
              ([value, label]) => ({ value, label })
          );

    return (
        <section className="settings-card">
            <div className="settings-card-header">
                <div>
                    <h2>Lični podaci</h2>
                    <p>
                        Ažurirajte osnovne informacije svog naloga.
                    </p>
                </div>
            </div>

            <div className="settings-form-grid">
                <label>
                    Ime
                    <input
                        name="first_name"
                        value={form.first_name}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Prezime
                    <input
                        name="last_name"
                        value={form.last_name}
                        onChange={handleChange}
                    />
                </label>

                <label className="full-width">
                    Email adresa
                    <input
                        type="email"
                        value={form.email}
                        disabled
                    />
                </label>

                <label>
                    Broj telefona
                    <input
                        name="cell_phone"
                        value={form.cell_phone}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Grad
                    <select
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                    >
                        <option value="">Izaberite grad</option>

                        {cityOptions.map((item) => (
                            <option
                                key={item.value}
                                value={item.value}
                            >
                                {item.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="full-width">
                    Adresa
                    <input
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Poštanski broj
                    <input
                        name="postal_code"
                        value={form.postal_code}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <div className="settings-card-footer">
                <div>
                    {error && (
                        <span className="settings-error">{error}</span>
                    )}
                    {success && (
                        <span className="settings-success">
                            Podaci su uspešno sačuvani.
                        </span>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving ? "Čuvanje..." : "Sačuvaj izmene"}
                </button>
            </div>
        </section>
    );
}
