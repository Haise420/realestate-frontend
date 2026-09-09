import { useEffect, useState } from "react";

import api from "../../api/axios";
import { getMe, logout } from "../../api/auth";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./ProfilePage.module.css";

type User = {
    email: string;
    first_name?: string;
    last_name?: string;
    cell_phone?: string;
    address?: string;
    city?: string;
    postal_code?: string;
    client_type?: string;
};

type FormData = User;

type Choice = {
    value: string;
    label: string;
};

type Choices = {
    gradovi?: Choice[] | Record<string, string>;
    KLIJENT?: Choice[] | Record<string, string>;
};

export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);

    const [form, setForm] = useState<FormData>({
        email: "",
        first_name: "",
        last_name: "",
        cell_phone: "",
        address: "",
        city: "",
        postal_code: "",
        client_type: "",
    });

    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);

    const [choices, setChoices] = useState<Choices>({});

    useEffect(() => {
        const fetchChoices = async () => {
            try {
                const res = await api.get("choices/");
                console.log("CHOICES RESPONSE:", res.data);
                setChoices(res.data);
            } catch (err) {
                console.error(
                    "GREŠKA PRI UČITAVANJU CHOICES:",
                    err
                );
            }
        };

        fetchChoices();
    }, []);

    useEffect(() => {
        getMe()
            .then((res) => {
                setUser(res.data);
                setForm(res.data);
            })
            .catch((err) => {
                console.error(
                    "GREŠKA PRI UČITAVANJU PROFILA:",
                    err
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = async () => {
        try {
            await api.patch("/auth/me/", form);

            setUser(form);
            setEditing(false);
        } catch (err) {
            console.error(
                "GREŠKA PRI ČUVANJU PROFILA:",
                err
            );
        }
    };

    const handleLogout = () => {
        logout();
        window.location.href = "/";
    };

    const getChoiceLabel = (
        choicesData:
            | Choice[]
            | Record<string, string>
            | undefined,
        value: string
    ) => {
        if (!choicesData) {
            return value;
        }

        if (Array.isArray(choicesData)) {
            const option = choicesData.find(
                (item) => item.value === value
            );

            return option?.label ?? value;
        }

        return choicesData[value] ?? value;
    };

    const renderField = (
        label: string,
        name: keyof User,
        disabled = false
    ) => {
        const value = (form[name] as string) || "";

        if (name === "client_type") {
            const clientTypeLabel = getChoiceLabel(
                choices.KLIJENT,
                value
            );

            return (
                <div className={styles.field}>
                    <label htmlFor={name}>
                        {label}
                    </label>

                    <input
                        id={name}
                        name={name}
                        value={clientTypeLabel}
                        disabled
                        readOnly
                        className={styles.input}
                    />
                </div>
            );
        }

    // ostatak tvoje postojeće logike...

        if (name === "city") {
            return (
                <div className={styles.field}>
                    <label htmlFor={name}>
                        {label}
                    </label>

                    <select
                        id={name}
                        name={name}
                        value={value}
                        onChange={handleChange}
                        disabled={!editing || disabled}
                        className={
                            editing && !disabled
                                ? styles.inputActive
                                : styles.input
                        }
                    >
                        <option value="">
                            -- Izaberite grad --
                        </option>

                        {Array.isArray(
                            choices.gradovi
                        )
                            ? choices.gradovi.map(
                                  (option) => (
                                      <option
                                          key={
                                              option.value
                                          }
                                          value={
                                              option.value
                                          }
                                      >
                                          {
                                              option.label
                                          }
                                      </option>
                                  )
                              )
                            : Object.entries(
                                  choices.gradovi || {}
                              ).map(
                                  ([value, label]) => (
                                      <option
                                          key={value}
                                          value={value}
                                      >
                                          {label}
                                      </option>
                                  )
                              )}
                    </select>
                </div>
            );
        }

        return (
            <div className={styles.field}>
                <label htmlFor={name}>
                    {label}
                </label>

                <input
                    id={name}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    disabled={
                        !editing || disabled
                    }
                    className={
                        editing && !disabled
                            ? styles.inputActive
                            : styles.input
                    }
                />
            </div>
        );
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                Učitavanje...
            </div>
        );
    }

    if (!user) {
        return (
            <div className={styles.loading}>
                Nema podataka o korisniku.
            </div>
        );
    }

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <section className={styles.card}>
                    <h1>Moj profil</h1>

                    <p className={styles.subtitle}>
                        Pregledajte i izmenite podatke
                        svog naloga.
                    </p>

                    <div className={styles.grid}>
                        {renderField(
                            "Email",
                            "email",
                            true
                        )}

                        {renderField(
                            "Ime",
                            "first_name"
                        )}

                        {renderField(
                            "Prezime",
                            "last_name"
                        )}

                        {renderField(
                            "Telefon",
                            "cell_phone"
                        )}

                        {renderField(
                            "Adresa",
                            "address"
                        )}

                        {renderField(
                            "Grad",
                            "city"
                        )}

                        {renderField(
                            "Poštanski broj",
                            "postal_code"
                        )}

                        {renderField(
                            "Tip klijenta",
                            "client_type",
                            true
                        )}
                    </div>

                    <div className={styles.actions}>
                        {!editing ? (
                            <button
                                type="button"
                                className={
                                    styles.primaryButton
                                }
                                onClick={() =>
                                    setEditing(true)
                                }
                            >
                                Izmeni profil
                            </button>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    className={
                                        styles.primaryButton
                                    }
                                    onClick={
                                        handleSave
                                    }
                                >
                                    Sačuvaj
                                </button>

                                <button
                                    type="button"
                                    className={
                                        styles.secondaryButton
                                    }
                                    onClick={() =>
                                        setEditing(false)
                                    }
                                >
                                    Otkaži
                                </button>
                            </>
                        )}

                        <button
                            type="button"
                            className={
                                styles.dangerButton
                            }
                            onClick={handleLogout}
                        >
                            Odjavi se
                        </button>
                    </div>
                </section>
            </main>
        </>
    );
}