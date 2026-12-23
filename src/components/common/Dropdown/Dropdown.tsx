import { useEffect, useRef, useState } from "react";
import styles from "./Dropdown.module.css";
import ChevronDown from "../../../assets/icons/ChevronDown";
import DropdownItem from "./DropdownItem";
import searchIcon from "../../../assets/images/search-icon.png"


export type DropdownOption = {
    value: string;
    label: string;
    
};

type DropdownProps = {
    placeholder: string;
    options: DropdownOption[];
    value: string;
    onChange: (value: string) => void;
    icon?: string;
    searchable?: boolean;
    className?: string;
};



function Dropdown({ placeholder, options, icon, searchable, onChange, value, className }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    const filteredOptions =
        search.trim() === ""
            ? options.slice(0, 35)
            : options.filter((option) =>
                option.label
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );

    const selectedOption =
    options.find((option) => option.value === value) ?? null;

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

            
    return (
        <div
            ref={dropdownRef}
            className={`${styles.dropdown} ${className ?? ""}`}
        >
<div className={styles.triggerWrapper}>
    <button
        type="button"
        className={styles["dropdown-trigger"]}
        onClick={() => setIsOpen(!isOpen)}
    >
        <div className={styles["dropdown-content"]}>
            {icon && <img src={icon} alt="Dropdown Icon" />}

            <span>
                {selectedOption ? selectedOption.label : placeholder}
            </span>
        </div>

        <ChevronDown />
    </button>

    {selectedOption && (
        <button
            type="button"
            className={styles.clearButton}
            aria-label="Poništi izbor"
            onClick={() => {
                onChange("");
                setSearch("");
            }}
        >
            ×
        </button>
    )}
</div>

            {isOpen && (
                <div className={styles["dropdown-menu"]}>
                        {searchable && (
                        <div className={styles["dropdown-search"]}>
                            <input
                                type="text"
                                placeholder="Pretraži grad..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                             <img
                                className={styles["search-icon"]}
                                src={searchIcon}
                                alt=""
                            />
                        </div>
                        )}


                        {filteredOptions.map((option) => (
                            <DropdownItem
                                key={option.value}
                                option={option}
                                onClick={(selected) => {
                                    onChange(selected.value);
                                    setIsOpen(false);
                                }}
                            />
                        ))}


                </div>
            )}
        </div>
    );
}

export default Dropdown;