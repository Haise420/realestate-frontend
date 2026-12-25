
import {
    Maximize,
    DoorOpen,
    Layers,
    Bath,
    LayoutGrid,
    Flame,
    Droplets,
    Waves,
    Bus,
    ShieldCheck,
    Zap,
    Home,
    Compass,
    Building2,
    Trees,
    Lightbulb,
    type LucideIcon,
} from "lucide-react";

import type { Property } from "../../types/property";
import styles from "./PropertyDetails.module.css";

type PropertyDetailsProps = {
    property: Property;
    choices: any;
};

type Characteristic = {
    label: string;
    value: string | number | string[] | null | undefined;
    icon: LucideIcon;
};

type EquipmentGroup = {
    label: string;
    value: string[];
    icon: LucideIcon;
};

const formatValue = (value: unknown): string => {
    if (Array.isArray(value)) return value.join(", ");
    if (value === null || value === undefined || value === "") return "";
    return String(value);
};

export default function PropertyDetails({ property }: PropertyDetailsProps) {
    const characteristics: Characteristic[] = [
        { label: "Površina", value: property.area != null ? `${property.area} m²` : null, icon: Maximize },
        { label: "Broj soba", value: property.rooms, icon: DoorOpen },
        { label: "Sprat", value: property.floor, icon: Layers },
        { label: "Kupatila", value: property.bathroom_number, icon: Bath },
        { label: "Ukupno prostorija", value: property.total_number_of_rooms, icon: LayoutGrid },
    ].filter((item) => item.value !== null && item.value !== undefined && item.value !== "");

    const installations: Characteristic[] = [
        { label: "Grejanje", value: property.heating_type, icon: Flame },
        { label: "Topla voda", value: property.hot_water, icon: Droplets },
        { label: "Kanalizacija", value: property.sewage_system, icon: Waves },
        { label: "Javni prevoz", value: property.public_transport, icon: Bus },
        { label: "Pozicija", value: property.located, icon: Compass },
    ].filter((item) => formatValue(item.value) !== "");

    const equipment: EquipmentGroup[] = [
        { label: "Tehnička opremljenost", value: property.technical_equipment, icon: Zap },
        { label: "Dodatna opremljenost", value: property.additional_equipment, icon: Lightbulb },
        { label: "Sigurnosna oprema", value: property.additional_furnishing, icon: ShieldCheck },
    ].filter((item) => Array.isArray(item.value) && item.value.length > 0);

    const specificDetails: Characteristic[] = [
        { label: "Struktura stana", value: property.structure, icon: Building2 },
        { label: "Vrsta stana", value: property.apartment_type, icon: Home },
        { label: "Spratnost", value: property.floor_level, icon: Layers },
        { label: "Orijentacija", value: property.orientation, icon: Compass },
        { label: "Nameštenost", value: property.furnished, icon: Home },
        { label: "Tip kuće", value: property.house_type, icon: Home },
        { label: "Vrsta kuće", value: property.house_category, icon: Building2 },
        { label: "Površina placa", value: property.land_area_in_ares != null ? `${property.land_area_in_ares} ari` : null, icon: Maximize },
        { label: "Površina dvorišta", value: property.yard_area != null ? `${property.yard_area} m²` : null, icon: Trees },
        { label: "Tip terena", value: property.terrain, icon: Trees },
        { label: "Dostupnost vode", value: property.water_availability, icon: Droplets },
        { label: "Dostupnost struje", value: property.electricity_availability, icon: Zap },
    ].filter((item) => formatValue(item.value) !== "");

    return (
        <div className={styles.details}>
            {characteristics.length > 0 && (
                <section className={styles.section} aria-labelledby="property-characteristics">
                    <h2 id="property-characteristics">Karakteristike nekretnine</h2>

                    <div className={styles.characteristicsGrid}>
                        {characteristics.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div className={styles.characteristic} key={item.label}>
                                    <div className={styles.characteristicIcon} aria-hidden="true">
                                        <Icon size={21} strokeWidth={1.8} />
                                    </div>
                                    <div className={styles.characteristicInfo}>
                                        <span>{item.label}</span>
                                        <strong>{formatValue(item.value)}</strong>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {installations.length > 0 && (
                <section className={styles.section} aria-labelledby="property-installations">
                    <h2 id="property-installations">Instalacije i infrastruktura</h2>

                    <div className={styles.infoList}>
                        {installations.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div className={styles.infoRow} key={item.label}>
                                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                                    <span>{item.label}</span>
                                    <strong>{formatValue(item.value)}</strong>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {equipment.length > 0 && (
                <section className={styles.section} aria-labelledby="property-equipment">
                    <h2 id="property-equipment">Opremljenost</h2>

                    <div className={styles.equipmentGroups}>
                        {equipment.map((group) => {
                            const Icon = group.icon;

                            return (
                                <div className={styles.equipmentGroup} key={group.label}>
                                    <div className={styles.equipmentHeading}>
                                        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                                        <h3>{group.label}</h3>
                                    </div>

                                    <div className={styles.tags}>
                                        {group.value.map((item) => (
                                            <span className={styles.tag} key={item}>
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {specificDetails.length > 0 && (
                <section className={styles.section} aria-labelledby="property-additional-details">
                    <h2 id="property-additional-details">Dodatne karakteristike</h2>

                    <div className={styles.infoList}>
                        {specificDetails.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div className={styles.infoRow} key={item.label}>
                                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                                    <span>{item.label}</span>
                                    <strong>{formatValue(item.value)}</strong>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
}
