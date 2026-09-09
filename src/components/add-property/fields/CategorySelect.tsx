import { useEffect, useRef, useState } from "react";
import { CATEGORY_LABELS } from "../../../config/categoryLabels";
import styles from "./CategorySelect.module.css";
import ChevronDown from "../../../assets/icons/ChevronDown";

type CategorySelectProps = {
  category: string;
  choices: any;
  onChange: (category: string) => void;
};

const CategorySelect = ({
  category,
  choices,
  onChange,
}: CategorySelectProps) => {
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

  const selectedLabel =
    CATEGORY_LABELS[category] || "Izaberi kategoriju";

  const handleSelect = (value: string) => {
    onChange(value);
    setIsOpen(false);
  };

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
    >
      <button
        type="button"
        className={`${styles.categorySelect} ${
          isOpen ? styles.open : ""
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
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
          {Object.entries(choices.kategorija || {}).map(
            ([groupKey, groupLabel]) => {
              const subcategories =
                choices.kategorija_map?.[groupKey] || [];

              return (
                <div
                  key={groupKey}
                  className={styles.group}
                >
                  <div className={styles.groupLabel}>
                    {groupLabel as string}
                  </div>

                  {subcategories.map(
                    (value: string) => (
                      <button
                        type="button"
                        key={value}
                        className={`${styles.option} ${
                          category === value
                            ? styles.selected
                            : ""
                        }`}
                        onClick={() =>
                          handleSelect(value)
                        }
                      >
                        {CATEGORY_LABELS[value] ||
                          value}
                      </button>
                    )
                  )}
                </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
};

export default CategorySelect;