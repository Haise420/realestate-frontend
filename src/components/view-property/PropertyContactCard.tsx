
import type { Property } from "../../types/property";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
    
    MapPin,
    ShieldCheck,
    CalendarBlank,
    User,
    Phone,
    ChatCircleText,
} from "@phosphor-icons/react";

import styles from "./PropertyContactCard.module.css";

type PropertyContactCardProps = {
    property: Property;
    onSendMessage: () => void;
};

export default function PropertyContactCard({
    property,
    onSendMessage,
}: PropertyContactCardProps) {
    const client = property.client;
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (!client) return null;

    const agency = client.agency;
    const isAgency = Boolean(agency);
    const isOwner = property.owner === user?.id;

    const fullName = `${client.first_name} ${client.last_name}`.trim();

    const initials = isAgency
        ? agency!.title.substring(0, 2).toUpperCase()
        : `${client.first_name?.charAt(0) || ""}${client.last_name?.charAt(0) || ""}`.toUpperCase();

    const handleSendMessage = () => {
        if (!isAuthenticated) {
            navigate("/prijava");
            return;
        }

        if (!isOwner) {
            onSendMessage();
        }
    };

    const handleCall = () => {
        if (!isAuthenticated) {
            navigate("/prijava");
            return;
        }

        if (client.cell_phone) {
            window.location.href = `tel:${client.cell_phone}`;
        }
    };

    const formatDate = (date: string) => {
        return new Intl.DateTimeFormat("sr-Latn-RS", {
            month: "long",
            year: "numeric",
        }).format(new Date(date));
    };

    if (isOwner) {
        return (
            <div className={styles.card}>
                <div className={styles.ownerMessage}>
                    <User size={22} weight="duotone" />
                    <span>Ovo je vaš oglas.</span>
                </div>
            </div>
        );
    }

    return (
        <aside className={styles.card}>

            {/* PROFILE HEADER */}

            <div className={styles.profileHeader}>
                <div className={styles.identity}>
                    <div className={styles.avatar}>
                       {isAgency && agency?.logo ? (
                            <img
                                src={agency.logo}
                                alt={`Logo agencije ${agency.title}`}
                                loading="lazy"
                                decoding="async"
                            />
                        ) : (
                            <span aria-hidden="true">{initials}</span>
                        )}
                    </div>

                    <div className={styles.profileInfo}>
                        <span className={styles.eyebrow}>
                            OGLAS POSTAVIO
                        </span>

                        <h3>
                            {isAgency ? agency!.title : fullName}
                        </h3>

                        <span className={styles.accountType}>
                            {isAgency ? "Agencija za nekretnine" : "Privatni vlasnik"}
                        </span>
                    </div>
                </div>

                {isAgency && agency?.approved && (
                    <div className={styles.verifiedBadge}>
                        <ShieldCheck size={17} weight="fill" aria-hidden="true"  />
                        Verifikovana
                    </div>
                )}
            </div>

            {/* INFORMATION */}

            <div className={styles.information}>

                {isAgency && agency?.city && (
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>
                            <MapPin size={17} aria-hidden="true"  />
                            Lokacija
                        </span>

                        <strong>{agency.city}</strong>
                    </div>
                )}

                {!isAgency && (
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>
                            <User size={17} aria-hidden="true" />
                            Oglašivač
                        </span>

                        <strong>Privatno lice</strong>
                    </div>
                )}

                {isAgency && agency?.created_at && (
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>
                            <CalendarBlank size={17}  aria-hidden="true"  />
                            Član od
                        </span>

                        <strong>{formatDate(agency.created_at)}</strong>
                    </div>
                )}

            </div>

            {/* CONTACT ACTIONS */}

            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.messageButton}
                    onClick={handleSendMessage}
                >
                    <ChatCircleText size={19} weight="regular" />
                    Pošalji poruku
                </button>

                <button
                    type="button"
                    className={styles.callButton}
                    disabled={!client.cell_phone}
                    onClick={handleCall}
                >
                    <Phone size={19} weight="regular" />
                    Pozovi
                </button>
            </div>

        </aside>
    );
}
