import { useEffect } from "react";
import type { FormEvent, MouseEvent } from "react";
import styles from "./AdvancedFiltersModal.module.css";
import type {
    Filters,
    UpdateFilter,
    ChoiceOptions,
    Choices,
} from "../../../types/search";
import CategorySelect from "../../../pages/Search/CategorySelect";
import Dropdown from "../../common/Dropdown/Dropdown";
import locationIcon from "../../../assets/images/location-icon.png";


const filterGroups = [
    {
        title: "Tehnička opremljenost",
        choicesKey: "tehnicka_opremljenost",
        filterKey: "tehnicka_opremljenost",
    },
    {
        title: "Dodatna opremljenost",
        choicesKey: "dodatna_opremljenost",
        filterKey: "dodatna_opremljenost",
    },
    {
        title: "Sigurnosna oprema",
        choicesKey: "sigurnosna_oprema",
        filterKey: "sigurnosna_oprema",
    },
    {
        title: "Grejanje",
        choicesKey: "grejanje",
        filterKey: "grejanje",
    },
    {
        title: "Stanje nekretnine",
        choicesKey: "stanje_nekretnine",
        filterKey: "stanje_nekretnine",
    },
    {
        title: "Struktura stana",
        choicesKey: "struktura_choices",
        filterKey: "struktura",
    },
    {
        title: "Vrsta stana",
        choicesKey: "vrsta_stana",
        filterKey: "vrsta_stana",
    },
    {
        title: "Nameštenost",
        choicesKey: "furnished_choices",
        filterKey: "furnished",
    },
    {
        title: "Orijentacija",
        choicesKey: "orijentacija_choices",
        filterKey: "orijentacija",
    },
    {
        title: "Teren",
        choicesKey: "teren",
        filterKey: "teren",
    },
    {
        title: "Kanalizacija",
        choicesKey: "kanalizacija",
        filterKey: "kanalizacija",
    },
    {
        title: "Voda",
        choicesKey: "voda_choices",
        filterKey: "voda",
    },
    {
        title: "Struja",
        choicesKey: "struja_choices",
        filterKey: "struja",
    },
    {
        title: "Gradski prevoz",
        choicesKey: "gradski_prevoz",
        filterKey: "gradski_prevoz",
    },
];

const selectGroups = [
    {
        title: "Vrsta kuće",
        choicesKey: "tip_kuce",
        filterKey: "tip_kuce",
    },
    {
        title: "Tip kuće",
        choicesKey: "vrsta_kuce",
        filterKey: "vrsta_kuce",
    },
];

const numberFields = [
    { name: "minRooms", label: "Broj soba od" },
    { name: "maxRooms", label: "Broj soba do" },
    { name: "minBathrooms", label: "Kupatila od" },
    { name: "maxBathrooms", label: "Kupatila do" },
    { name: "minFloor", label: "Sprat od" },
    { name: "maxFloor", label: "Sprat do" },
    { name: "minFloors", label: "Spratnost od" },
    { name: "maxFloors", label: "Spratnost do" },
];

function getOptions(options: ChoiceOptions = {}) {
    return Object.entries(options);
}

type CheckboxGroupProps = {
    title: string;
    name: string;
    options?: ChoiceOptions;
    filters: Filters;
    updateFilter: UpdateFilter;
};

function CheckboxGroup({
    title,
    name,
    options = {},
    filters,
    updateFilter,
}: CheckboxGroupProps) {
    const selected: string[] = Array.isArray(filters[name])
        ? (filters[name] as string[])
        : [];

    const toggle = (value: string) => {
        const next = selected.includes(value)
            ? selected.filter((item) => item !== value)
            : [...selected, value];

        updateFilter(name, next);
    };

    return (
        <section className={styles.filterSection}>
            <h3>{title}</h3>

            <div className={styles.checkboxGrid}>
                {getOptions(options).map(([value, label]) => (
                    <label className={styles.checkboxOption} key={value}>
                        <input
                            type="checkbox"
                            checked={selected.includes(value)}
                            onChange={() => toggle(value)}
                        />

                        <span className={styles.customCheckbox} />
                        <span>{label}</span>
                    </label>
                ))}
            </div>
        </section>
    );
}

type SelectFieldProps = {
    label: string;
    name: string;
    options?: ChoiceOptions;
    filters: Filters;
    updateFilter: UpdateFilter;
};

function SelectField({
    label,
    name,
    options = {},
    filters,
    updateFilter,
}: SelectFieldProps) {
    return (
        <label className={styles.field}>
            <span>{label}</span>

            <select
                value={filters[name] ?? ""}
                onChange={(event) => updateFilter(name, event.target.value)}
            >
                <option value="">Sve</option>

                {getOptions(options).map(([value, text]) => (
                    <option value={value} key={value}>
                        {text}
                    </option>
                ))}
            </select>
        </label>
    );
}

type NumberFieldProps = {
    name: string;
    label: string;
    filters: Filters;
    updateFilter: UpdateFilter;
};

function NumberField({
    name,
    label,
    filters,
    updateFilter,
}: NumberFieldProps) {
    return (
        <label className={styles.field}>
            <span>{label}</span>

            <input
                type="number"
                min="0"
                value={filters[name] ?? ""}
                onChange={(event) => updateFilter(name, event.target.value)}
                placeholder="Sve"
            />
        </label>
    );
}

type AdvancedFiltersModalProps = {
    isOpen: boolean;
    onClose: () => void;
    filters: Filters;
    updateFilter: UpdateFilter;
    onApply: () => void;
    onReset: () => void;
    totalCount: number;
    choices?: Choices;
};

export default function AdvancedFiltersModal({
    isOpen,
    onClose,
    filters,
    updateFilter,
    onApply,
    onReset,
    totalCount,
    choices = {},
}: AdvancedFiltersModalProps) {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onApply();
    };

    const priceAndAreaFields = [
        { name: "minPrice", label: "Cena od (€)" },
        { name: "maxPrice", label: "Cena do (€)" },
        { name: "minArea", label: "Površina od (m²)" },
        { name: "maxArea", label: "Površina do (m²)" },
    ];

    return (
        <div
            className={styles.overlay}
            onMouseDown={(event: MouseEvent<HTMLDivElement>) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <form className={styles.modal} onSubmit={handleSubmit}>
                <header className={styles.header}>
                    <div>
                        <h2>Filteri</h2>
                        <p>
                            Pronađite nekretninu po svojim kriterijumima
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Zatvori filtere"
                    >
                        ×
                    </button>
                </header>

                <div className={styles.content}>
                    <section className={styles.filterSection}>
                        <h3>Osnovni filteri</h3>

                        <div className={styles.fieldGrid}>
                            <div className={styles.categoryField}>
                                <span className={styles.categoryLabel}>Kategorija</span>

                                <div className={styles.categoryControl}>
                                    <CategorySelect
                                        category={filters.category}
                                        choices={choices}
                                        onChange={(value) => updateFilter("category", value)}
                                    />
                                </div>
                            </div>

                            <div className={styles.field}>
                                <span className={styles.floatingLabel}>Grad</span>

                                <Dropdown
                                className={styles.cityDropdown}
                                    placeholder="Izaberi grad"
                                    options={Object.entries(choices?.gradovi ?? {}).map(([value, label]) => ({
                                        value,
                                        label: String(label),
                                    }))}
                                    icon={locationIcon}
                                    searchable
                                    value={filters.city}
                                    onChange={(value) => updateFilter("city", value)}
                                />
                            </div>

                            <SelectField
                                label="Vrsta oglasa"
                                name="listing"
                                options={choices.rent_choices}
                                filters={filters}
                                updateFilter={updateFilter}
                            />

                            <SelectField
                                label="Tip oglašivača"
                                name="client_type"
                                options={choices.klijent}
                                filters={filters}
                                updateFilter={updateFilter}
                            />

                            {priceAndAreaFields.map((field) => (
                                <NumberField
                                    key={field.name}
                                    {...field}
                                    filters={filters}
                                    updateFilter={updateFilter}
                                />
                            ))}
                        </div>
                    </section>

                    <section className={styles.filterSection}>
                        <h3>Karakteristike nekretnine</h3>

                        <div className={styles.fieldGrid}>
                            {numberFields.map((field) => (
                                <NumberField
                                    key={field.name}
                                    {...field}
                                    filters={filters}
                                    updateFilter={updateFilter}
                                />
                            ))}
                        </div>
                    </section>

                    {filterGroups.map((group) => (
                        <CheckboxGroup
                            key={group.choicesKey}
                            title={group.title}
                            name={group.filterKey}
                            options={choices[group.choicesKey]}
                            filters={filters}
                            updateFilter={updateFilter}
                        />
                    ))}

                    {selectGroups.map((group) => (
                        <SelectField
                            key={group.choicesKey}
                            label={group.title}
                            name={group.filterKey}
                            options={choices[group.choicesKey]}
                            filters={filters}
                            updateFilter={updateFilter}
                        />
                    ))}
                </div>

                <footer className={styles.footer}>
                    <button
                        type="button"
                        className={styles.resetButton}
                        onClick={onReset}
                    >
                        Resetuj filtere
                    </button>

                    <button
                        type="submit"
                        className={styles.applyButton}
                    >
                        Prikaži {totalCount} oglasa
                    </button>
                </footer>
            </form>
        </div>
    );
}