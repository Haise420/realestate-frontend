
import { useEffect, useState } from "react";
import api from "../../api/axios";
import type { Agency } from "../../types/user";

interface Choice {
    value: string;
    label: string;
}

interface Props {
    agency: Agency;
    choices: {
        gradovi?: Choice[] | Record<string, string>;
        DRZAVE?: Choice[] | Record<string, string>;
    };
    onUpdate: (agency: Agency) => void;
}

export default function AgencyInformation({
    agency,
    choices,
    onUpdate,
}: Props) {
    const [form, setForm] = useState({
        title: agency.title ?? "",
        city: agency.city ?? "",
        country: agency.country ?? "",
        postal_code: agency.postal_code ?? "",
        summary: agency.summary ?? "",
        description: agency.description ?? "",
        broker_registration_number: String(
            agency.broker_registration_number ?? ""
        ),
        business_phone: agency.business_phone ?? "",
        cell_phone: agency.cell_phone ?? "",
        website: agency.website ?? "",
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        setForm({
            title: agency.title ?? "",
            city: agency.city ?? "",
            country: agency.country ?? "",
            postal_code: agency.postal_code ?? "",
            summary: agency.summary ?? "",
            description: agency.description ?? "",
            broker_registration_number: String(
                agency.broker_registration_number ?? ""
            ),
            business_phone: agency.business_phone ?? "",
            cell_phone: agency.cell_phone ?? "",
            website: agency.website ?? "",
        });
    }, [agency]);

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value,
        }));

        setSuccess(false);
        setError("");
    };

    const getOptions = (
        data: Choice[] | Record<string, string> | undefined
    ): Choice[] => {
        if (Array.isArray(data)) return data;

        return Object.entries(data ?? {}).map(([value, label]) => ({
            value,
            label,
        }));
    };

    const handleSave = async () => {
        if (!form.broker_registration_number.trim()) {
            setError("Unesite broj licence posrednika.");
            return;
        }

        setSaving(true);
        setError("");
        setSuccess(false);

        try {
            const payload = {
                agency: {
                    ...form,
                    broker_registration_number: Number(
                        form.broker_registration_number
                    ),
                },
            };

            const response = await api.patch("/auth/me/", payload);

            const updatedAgency: Agency = {
                ...agency,
                ...payload.agency,
                ...(response.data?.agency ?? {}),
            };

            onUpdate(updatedAgency);
            setSuccess(true);
        } catch (error: any) {
            console.error("Greška pri čuvanju agencije:", error);

            const data = error.response?.data;

            setError(
                data?.detail ||
                data?.agency?.detail ||
                Object.values(data?.agency ?? data ?? {})
                    .flat()
                    .join(" ") ||
                "Greška pri čuvanju podataka agencije."
            );
        } finally {
            setSaving(false);
        }
    };

    const cityOptions = getOptions(choices.gradovi);
    const countryOptions = getOptions(choices.DRZAVE);

    return (
        <section className="settings-card">
            <div className="settings-card-header">
                <div>
                    <h2>Podaci agencije</h2>
                    <p>
                        Upravljajte informacijama o svojoj agenciji.
                    </p>
                </div>

                <span
                    className={`agency-status ${
                        agency.approved ? "approved" : "pending"
                    }`}
                >
                    {agency.approved
                        ? "Verifikovana"
                        : "Čeka odobrenje"}
                </span>
            </div>

            <div className="settings-form-grid">
                <label className="full-width">
                    Naziv agencije
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Broj licence posrednika
                    <input
                        type="number"
                        name="broker_registration_number"
                        value={form.broker_registration_number}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Poslovni telefon
                    <input
                        name="business_phone"
                        value={form.business_phone}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Mobilni telefon
                    <input
                        name="cell_phone"
                        value={form.cell_phone}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Web sajt
                    <input
                        type="url"
                        name="website"
                        value={form.website}
                        onChange={handleChange}
                        placeholder="https://"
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
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Država
                    <select
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                    >
                        <option value="">Izaberite državu</option>
                        {countryOptions.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Poštanski broj
                    <input
                        name="postal_code"
                        value={form.postal_code}
                        onChange={handleChange}
                    />
                </label>

                <label className="full-width">
                    Kratak opis
                    <input
                        name="summary"
                        maxLength={255}
                        value={form.summary}
                        onChange={handleChange}
                        placeholder="Ukratko predstavite agenciju"
                    />
                </label>

                <label className="full-width">
                    Opis agencije
                    <textarea
                        name="description"
                        rows={5}
                        maxLength={755}
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Detaljnije predstavite svoju agenciju..."
                    />
                    <span className="field-counter">
                        {form.description.length}/755
                    </span>
                </label>
            </div>

            <div className="settings-card-footer">
                <div>
                    {error && (
                        <span className="settings-error">{error}</span>
                    )}
                    {success && (
                        <span className="settings-success">
                            Podaci agencije su uspešno sačuvani.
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
