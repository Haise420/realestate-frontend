import { useEffect, useRef, useState } from "react";
import styles from "./CustomMultiSelect.module.css";
import ChevronDown from "../../../assets/icons/ChevronDown";

type CustomMultiSelectProps = {
  label?: string;
  value: string[];
  options: Record<string, string>;
  onChange: (value: string[]) => void;
  placeholder?: string;
};

const CustomMultiSelect = ({
  label,
  value,
  options,
  onChange,
  placeholder = "Izaberi",
}: CustomMultiSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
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

  const handleSelect = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(
        value.filter((item) => item !== optionValue)
      );
      return;
    }

    onChange([...value, optionValue]);
  };

  const selectedLabels = value
    .map((optionValue) => options[optionValue])
    .filter(Boolean);

  return (
    <div className={styles.standardMultiSelect}>
      {label && <label>{label}</label>}

      <div
        ref={wrapperRef}
        className={styles.wrapper}
      >
        <button
          type="button"
          className={`${styles.select} ${
            isOpen ? styles.open : ""
          }`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={styles.selectedText}>
            {selectedLabels.length > 0
              ? selectedLabels.length === 1
                ? selectedLabels[0]
                : `${selectedLabels.length} izabrano`
              : placeholder}
          </span>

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
            {Object.entries(options).map(
              ([optionValue, label]) => {
                const selected =
                  value.includes(optionValue);

                return (
                  <button
                    type="button"
                    key={optionValue}
                    className={`${styles.option} ${
                      selected
                        ? styles.selected
                        : ""
                    }`}
                    onClick={() =>
                      handleSelect(optionValue)
                    }
                  >
                    <span
                      className={`${styles.checkbox} ${
                        selected
                          ? styles.checked
                          : ""
                      }`}
                    >
                      {selected ? "✓" : ""}
                    </span>

                    <span>{label}</span>
                  </button>
                );
              }
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomMultiSelect;