
import { useEffect, useRef, useState } from "react";
import styles from "./CustomSelect.module.css";
import ChevronDown from "../../../assets/icons/ChevronDown";

type CustomSelectProps = {
  label?: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
  placeholder?: string;
  searchable?: boolean;
  required?: boolean;
};

const CustomSelect = ({
  label,
  value,
  options,
  onChange,
  placeholder = "Izaberi",
  searchable = false,
  required = false,
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const selectedLabel = value
    ? options[value] || value
    : placeholder;

  const filteredOptions = Object.entries(options).filter(
    ([, label]) =>
      label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearch("");
  };

  const handleToggle = () => {
    setIsOpen((prev) => !prev);

    if (isOpen) {
      setSearch("");
    }
  };

  return (
    <div className={styles.standardSelect}>
      {label && (
        <label>
          {label}
          {required && (
            <span className={styles.required}>*</span>
          )}
        </label>
      )}

      <div
        ref={wrapperRef}
        className={styles.wrapper}
      >
        <button
          type="button"
          className={`${styles.select} ${
            isOpen ? styles.open : ""
          }`}
          onClick={handleToggle}
        >
          <span>{selectedLabel}</span>

          <span
            className={`${styles.arrow} ${
              isOpen ? styles.arrowOpen : ""
            }`}
          >
            <ChevronDown />
          </span>
        </button>

        {isOpen && (
          <div className={styles.dropdown}>
            {searchable && (
              <input
                type="text"
                className={styles.searchInput}
                value={search}
                placeholder="Pretraži grad"
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            )}

            {filteredOptions.map(
              ([optionValue, label]) => (
                <button
                  type="button"
                  key={optionValue}
                  className={`${styles.option} ${
                    value === optionValue
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() =>
                    handleSelect(optionValue)
                  }
                >
                  {label}
                </button>
              )
            )}

            {filteredOptions.length === 0 && (
              <div className={styles.noResults}>
                Nema rezultata
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomSelect;
