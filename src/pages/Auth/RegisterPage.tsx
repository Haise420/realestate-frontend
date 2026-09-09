import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { register, login } from "../../api/auth";
import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";
import Dropdown from "../../components/common/Dropdown/Dropdown";
import locationIcon from "../../assets/images/location-icon.png";
import styles from "./RegisterPage.module.css";
import api from "../../api/axios";

type ClientType = "" | "fizicko_lice" | "agencija";

export default function RegisterPage() {
    const navigate = useNavigate();

    const [clientType, setClientType] =
        useState<ClientType>("");

    const [cityOptions, setCityOptions] = useState<
        { value: string; label: string }[]
    >([]);

    const [form, setForm] = useState({
        // User
        email: "",
        password: "",

        // Client
        first_name: "",
        last_name: "",
        cell_phone: "",
        address: "",
        city: "",
        postal_code: "",
        client_type: "",

        // Agency
        agency_title: "",
        broker_registration_number: "",
        business_phone: "",
        agency_postal_code: "",
    });

    const handleClientTypeSelect = (
        type: ClientType
    ) => {
        setClientType(type);

        setForm((prev) => ({
            ...prev,
            client_type: type,
        }));
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async () => {
        try {
            await register(form);

            const data = await login(
                form.email,
                form.password
            );

            localStorage.setItem(
                "access",
                data.access
            );

            localStorage.setItem(
                "refresh",
                data.refresh
            );

            navigate("/");
        } catch (err: any) {
            console.error(
                "REGISTER ERROR:",
                err.response?.data
            );
        }
    };

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const response = await api.get("choices/");

                const options = Object.entries(
                    response.data.gradovi
                ).map(([value, label]) => ({
                    value,
                    label: label as string,
                }));

                setCityOptions(options);
            } catch (error) {
                console.error(
                    "GREŠKA PRI UČITAVANJU GRADOVA:",
                    error
                );
            }
        };

        fetchCities();
    }, []);

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <section className={styles.card}>
                    <h1>Napravite nalog</h1>

                    <p className={styles.subtitle}>
                        Kako želite da koristite platformu?
                    </p>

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
                            <span
                                className={
                                    styles.clientTypeTitle
                                }
                            >
                                Privatno lice
                            </span>

                            <span
                                className={
                                    styles.clientTypeDescription
                                }
                            >
                                Objavljujem i pronalazim
                                nekretnine kao privatno
                                lice.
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
                                handleClientTypeSelect(
                                    "agencija"
                                )
                            }
                        >
                            <span
                                className={
                                    styles.clientTypeTitle
                                }
                            >
                                Agencija / Firma
                            </span>

                            <span
                                className={
                                    styles.clientTypeDescription
                                }
                            >
                                Objavljujem nekretnine u ime
                                agencije ili firme.
                            </span>
                        </button>
                    </div>

                    {clientType && (
                        <div className={styles.form}>
                            {/* User */}

                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                            />

                            <input
                                name="password"
                                type="password"
                                placeholder="Lozinka"
                                value={form.password}
                                onChange={handleChange}
                            />

                            {/* Client */}

                            <input
                                name="first_name"
                                placeholder="Ime"
                                value={form.first_name}
                                onChange={handleChange}
                            />

                            <input
                                name="last_name"
                                placeholder="Prezime"
                                value={form.last_name}
                                onChange={handleChange}
                            />

                            <input
                                name="cell_phone"
                                placeholder="Broj telefona"
                                value={form.cell_phone}
                                onChange={handleChange}
                            />

                            <input
                                name="address"
                                placeholder="Adresa"
                                value={form.address}
                                onChange={handleChange}
                            />

                            <div className={styles["filter-location"]}>
                                <Dropdown
                                  className={styles.dropdown}
                                  placeholder="Grad"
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

                            <input
                                name="postal_code"
                                placeholder="Poštanski broj"
                                value={form.postal_code}
                                onChange={handleChange}
                            />

                            {/* Agency */}

                            {clientType === "agencija" && (
                                <>
                                    <input
                                        name="agency_title"
                                        placeholder="Naziv agencije / firme"
                                        value={
                                            form.agency_title
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <input
                                        name="broker_registration_number"
                                        type="number"
                                        placeholder="Broj licence / registracije"
                                        value={
                                            form.broker_registration_number
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <input
                                        name="business_phone"
                                        placeholder="Telefon firme"
                                        value={
                                            form.business_phone
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <input
                                        name="agency_postal_code"
                                        placeholder="Poštanski broj firme"
                                        value={
                                            form.agency_postal_code
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />
                                </>
                            )}

                            <button
                                type="button"
                                onClick={handleSubmit}
                                className={styles.submitButton}
                            >
                                Registruj se
                            </button>
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}