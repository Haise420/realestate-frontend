
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { getMe } from "../../api/auth";

import ProfileLayout from "./layout/ProfileLayout";

import PersonalInformation from "../../components/settings/PersonalInformation";
import AgencyInformation from "../../components/settings/AgencyInformation";
import PasswordSettings from "../../components/settings/PasswordSettings";

import type { User, Agency } from "../../types/user";

import styles from "./SettingsPage.module.css";

type Choice = {
    value: string;
    label: string;
};

type Choices = {
    gradovi?: Choice[] | Record<string, string>;
    DRZAVE?: Choice[] | Record<string, string>;
    KLIJENT?: Choice[] | Record<string, string>;
};

export default function SettingsPage() {
    const [user, setUser] = useState<User | null>(null);
    const [choices, setChoices] = useState<Choices>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadSettings = async () => {
            try {
                const [userResult, choicesResult] =
                    await Promise.allSettled([
                        getMe(),
                        api.get("choices/"),
                    ]);

                if (!isMounted) return;

                if (userResult.status === "fulfilled") {
                    setUser(userResult.value.data);
                } else {
                    console.error(
                        "Greška pri učitavanju korisnika:",
                        userResult.reason
                    );
                }

                if (choicesResult.status === "fulfilled") {
                    setChoices(choicesResult.value.data);
                } else {
                    console.error(
                        "Greška pri učitavanju izbora:",
                        choicesResult.reason
                    );
                }
            } catch (error) {
                console.error("Greška pri učitavanju podešavanja:", error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadSettings();

        return () => {
            isMounted = false;
        };
    }, []);

    const fullName = user
        ? [user.first_name, user.last_name]
              .filter(Boolean)
              .join(" ") || "Korisnik"
        : "Korisnik";

    const initials = fullName
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    const handleUserUpdate = (updatedUser: User) => {
        setUser(updatedUser);
    };

    const handleAgencyUpdate = (updatedAgency: Agency) => {
        setUser((current) =>
            current
                ? {
                      ...current,
                      agency: updatedAgency,
                  }
                : current
        );
    };

    if (loading) {
        return (
            <ProfileLayout
                activeItem="Podešavanja"
                fullName={fullName}
                initials={initials}
            >
                <div className={styles.loading}>
                    Učitavanje podešavanja...
                </div>
            </ProfileLayout>
        );
    }

    if (!user) {
        return (
            <ProfileLayout
                activeItem="Podešavanja"
                fullName={fullName}
                initials={initials}
            >
                <div className={styles.loading}>
                    Nije moguće učitati podatke naloga.
                </div>
            </ProfileLayout>
        );
    }

    return (
        <ProfileLayout
            activeItem="Podešavanja"
            fullName={fullName}
            initials={initials}
        >
            <main className={styles.settingsPage}>
                <header className={styles.pageHeader}>
                    <h1>Podešavanja</h1>
                    <p>
                        Upravljajte ličnim podacima i informacijama
                        svog naloga.
                    </p>
                </header>

                <PersonalInformation
                    user={user}
                    choices={choices}
                    onUpdate={handleUserUpdate}
                />

                {user.client_type === "agencija" && user.agency && (
                    <AgencyInformation
                        agency={user.agency}
                        choices={choices}
                        onUpdate={handleAgencyUpdate}
                    />
                )}

                <PasswordSettings />
            </main>
        </ProfileLayout>
    );
}
