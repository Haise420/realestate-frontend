
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { register } from "../../api/auth";
import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";
import Dropdown from "../../components/common/Dropdown/Dropdown";

import locationIcon from "../../assets/images/location-icon.png";
import authInterior from "../../assets/images/auth-interior.png";

import styles from "./RegisterPage.module.css";
import api from "../../api/axios";

type ClientType = "" | "fizicko_lice" | "agencija";

interface RegisterForm {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    cell_phone: string;
    address: string;
    city: string;
    postal_code: string;
    client_type: string;
    agency_title: string;
    broker_registration_number: string;
    business_phone: string;
    agency_postal_code: string;
}

interface CityOption {
    value: string;
    label: string;
}

export default function RegisterPage() {
    const navigate = useNavigate();

    const [clientType, setClientType] = useState<ClientType>("");
    const [cityOptions, setCityOptions] = useState<CityOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState<RegisterForm>({
        email: "",
        password: "",
        first_name: "",
        last_name: "",
        cell_phone: "",
        address: "",
        city: "",
        postal_code: "",
        client_type: "",
        agency_title: "",
        broker_registration_number: "",
        business_phone: "",
        agency_postal_code: "",
    });

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const response = await api.get("choices/");

                const options = Object.entries(
                    response.data.gradovi || {}
                ).map(([value, label]) => ({
                    value,
                    label: label as string,
                }));

                setCityOptions(options);
            } catch (err) {
                console.error("GREŠKA PRI UČITAVANJU GRADOVA:", err);
            }
        };

        fetchCities();
    }, []);

    const handleClientTypeSelect = (type: ClientType) => {
        setClientType(type);
        setError("");

        setForm((prev) => ({
            ...prev,
            client_type: type,
        }));
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (error) setError("");
    };

    const validateForm = () => {
        if (!clientType) {
            return "Izaberite tip naloga.";
        }

        const requiredFields = [
            ["email", "Unesite email adresu."],
            ["password", "Unesite lozinku."],
            ["first_name", "Unesite ime."],
            ["last_name", "Unesite prezime."],
            ["cell_phone", "Unesite broj telefona."],
            ["address", "Unesite adresu."],
            ["city", "Izaberite grad."],
            ["postal_code", "Unesite poštanski broj."],
        ];

        for (const [field, message] of requiredFields) {
            if (!form[field as keyof RegisterForm].trim()) {
                return message;
            }
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            return "Unesite ispravnu email adresu.";
        }

        if (form.password.length < 8) {
            return "Lozinka mora imati najmanje 8 karaktera.";
        }

        if (clientType === "agencija") {
            if (!form.agency_title.trim()) {
                return "Unesite naziv agencije.";
            }

            if (!form.broker_registration_number.trim()) {
                return "Unesite broj licence ili registracije.";
            }

            if (!form.business_phone.trim()) {
                return "Unesite telefon firme.";
            }

            if (!form.agency_postal_code.trim()) {
                return "Unesite poštanski broj firme.";
            }
        }

        return "";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const payload = {
                email: form.email,
                password: form.password,
                first_name: form.first_name,
                last_name: form.last_name,
                cell_phone: form.cell_phone,
                address: form.address,
                city: form.city,
                postal_code: form.postal_code,
                client_type: clientType,

                ...(clientType === "agencija" && {
                    agency_title: form.agency_title,
                    broker_registration_number: form.broker_registration_number,
                    business_phone: form.business_phone,
                    agency_postal_code: form.agency_postal_code,
                }),
            };

            await register(payload);

            navigate("/potvrda-email", {
                state: {
                    email: form.email,
                },
            });
        } catch (err: any) {
            const response = err.response?.data;

            if (response && typeof response === "object") {
                const firstError = Object.values(response)
                    .flat()
                    .find((value) => typeof value === "string");

                setError(
                    (firstError as string) ||
                    "Registracija nije uspela. Proverite podatke."
                );
            } else {
                setError("Došlo je do greške. Pokušajte ponovo.");
            }

            console.error("REGISTER ERROR:", response || err);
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
                            <h1>Napravite nalog</h1>
                            <p>
                                Pridružite se NadjiGajbu zajednici
                                i pronađite svoje mesto.
                            </p>
                        </div>

                        <form
                            className={styles.form}
                            onSubmit={handleSubmit}
                        >
                            {/* TIP NALOGA */}

                            <div className={styles.section}>
                                <div className={styles.sectionHeading}>
                                    <h2>Tip naloga</h2>
                                    <span>01</span>
                                </div>

                                <div className={styles.clientTypes}>
                                    <button
                                        type="button"
                                        className={`${styles.clientType} ${
                                            clientType === "fizicko_lice"
                                                ? styles.selected
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleClientTypeSelect(
                                                "fizicko_lice"
                                            )
                                        }
                                    >
                                        <span className={styles.clientTypeTitle}>
                                            Privatno lice
                                        </span>

                                        <span className={styles.clientTypeDescription}>
                                            Lični profil za objavljivanje
                                            i pronalaženje nekretnina.
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        className={`${styles.clientType} ${
                                            clientType === "agencija"
                                                ? styles.selected
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleClientTypeSelect("agencija")
                                        }
                                    >
                                        <span className={styles.clientTypeTitle}>
                                            Agencija / Firma
                                        </span>

                                        <span className={styles.clientTypeDescription}>
                                            Poslovni profil za oglašavanje
                                            nekretnina.
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {clientType && (
                                <>
                                    {/* PODACI O NALOGU */}

                                    <div className={styles.section}>
                                        <div className={styles.sectionHeading}>
                                            <h2>Podaci za nalog</h2>
                                            <span>02</span>
                                        </div>

                                        <div className={styles.fields}>
                                            <div className={styles.field}>
                                                <label htmlFor="email">
                                                    Email adresa
                                                </label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    placeholder="ime@email.com"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    autoComplete="email"
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label htmlFor="password">
                                                    Lozinka
                                                </label>
                                                <input
                                                    id="password"
                                                    name="password"
                                                    type="password"
                                                    placeholder="Najmanje 8 karaktera"
                                                    value={form.password}
                                                    onChange={handleChange}
                                                    autoComplete="new-password"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* LIČNI PODACI */}

                                    <div className={styles.section}>
                                        <div className={styles.sectionHeading}>
                                            <h2>Lični podaci</h2>
                                            <span>03</span>
                                        </div>

                                        <div className={styles.fields}>
                                            <div className={styles.field}>
                                                <label htmlFor="first_name">
                                                    Ime
                                                </label>
                                                <input
                                                    id="first_name"
                                                    name="first_name"
                                                    placeholder="Vaše ime"
                                                    value={form.first_name}
                                                    onChange={handleChange}
                                                    autoComplete="given-name"
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label htmlFor="last_name">
                                                    Prezime
                                                </label>
                                                <input
                                                    id="last_name"
                                                    name="last_name"
                                                    placeholder="Vaše prezime"
                                                    value={form.last_name}
                                                    onChange={handleChange}
                                                    autoComplete="family-name"
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label htmlFor="cell_phone">
                                                    Broj telefona
                                                </label>
                                                <input
                                                    id="cell_phone"
                                                    name="cell_phone"
                                                    type="tel"
                                                    placeholder="+381 6X XXX XXXX"
                                                    value={form.cell_phone}
                                                    onChange={handleChange}
                                                    autoComplete="tel"
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label htmlFor="address">
                                                    Adresa
                                                </label>
                                                <input
                                                    id="address"
                                                    name="address"
                                                    placeholder="Ulica i broj"
                                                    value={form.address}
                                                    onChange={handleChange}
                                                    autoComplete="street-address"
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label>Grad</label>
                                                <Dropdown
                                                    className={styles.dropdown}
                                                    placeholder="Izaberite grad"
                                                    options={cityOptions}
                                                    icon={locationIcon}
                                                    searchable
                                                    value={form.city}
                                                    onChange={(value) =>
                                                        setForm((prev) => ({
                                                            ...prev,
                                                            city: value,
                                                        }))
                                                    }
                                                />
                                            </div>

                                            <div className={styles.field}>
                                                <label htmlFor="postal_code">
                                                    Poštanski broj
                                                </label>
                                                <input
                                                    id="postal_code"
                                                    name="postal_code"
                                                    placeholder="Poštanski broj"
                                                    value={form.postal_code}
                                                    onChange={handleChange}
                                                    autoComplete="postal-code"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* AGENCIJSKI PODACI */}

                                    {clientType === "agencija" && (
                                        <div className={styles.section}>
                                            <div className={styles.sectionHeading}>
                                                <h2>Podaci o agenciji</h2>
                                                <span>04</span>
                                            </div>

                                            <div className={styles.fields}>
                                                <div className={styles.field}>
                                                    <label htmlFor="agency_title">
                                                        Naziv agencije / firme
                                                    </label>
                                                    <input
                                                        id="agency_title"
                                                        name="agency_title"
                                                        placeholder="Naziv firme"
                                                        value={form.agency_title}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label htmlFor="broker_registration_number">
                                                        Broj licence / registracije
                                                    </label>
                                                    <input
                                                        id="broker_registration_number"
                                                        name="broker_registration_number"
                                                        placeholder="Broj licence"
                                                        value={form.broker_registration_number}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label htmlFor="business_phone">
                                                        Telefon firme
                                                    </label>
                                                    <input
                                                        id="business_phone"
                                                        name="business_phone"
                                                        type="tel"
                                                        placeholder="+381 11 XXX XXXX"
                                                        value={form.business_phone}
                                                        onChange={handleChange}
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label htmlFor="agency_postal_code">
                                                        Poštanski broj firme
                                                    </label>
                                                    <input
                                                        id="agency_postal_code"
                                                        name="agency_postal_code"
                                                        placeholder="Poštanski broj"
                                                        value={form.agency_postal_code}
                                                        onChange={handleChange}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {error && (
                                <div className={styles.error}>
                                    {error}
                                </div>
                            )}

                            {clientType && (
                                <div className={styles.submitArea}>
                                    <button
                                        type="submit"
                                        className={styles.submitButton}
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Kreiranje naloga..."
                                            : "Registrujte se"}
                                    </button>

                                    <p>
                                        Već imate nalog?{" "}
                                        <button
                                            type="button"
                                            onClick={() => navigate("/prijava")}
                                        >
                                            Prijavite se
                                        </button>
                                    </p>
                                </div>
                            )}
                        </form>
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
