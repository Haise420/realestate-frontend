import { FIELD_TYPES } from "../../../config/fieldTypes";
import { FIELD_LABELS } from "../../../config/fieldLabels";
import { FIELD_CHOICES_MAP } from "../../../config/fieldChoicesMap";
import { isFieldRequired } from "../../../config/fieldRequired";
import { APARTMENT_STRUCTURE_CONFIG } from "../../../config/apartmentCategoryMap";
import styles from "./DynamicField.module.css";
import CustomSelect from "./CustomSelect";
import CustomMultiSelect from "./CustomMultiSelect";
import CustomTextArea from "./CustomTextArea";

type DynamicFieldProps = {
  field: string;
  value: any;
  choices: any;
  onChange: (value: any) => void;
  category?: string;
};

const DynamicField = ({
  field,
  value,
  choices,
  onChange,
  category
}: DynamicFieldProps) => {
  const type = FIELD_TYPES[field];
  const choiceKey = FIELD_CHOICES_MAP[field];
  const options = choices[choiceKey];
  const apartmentConfig =
    field === "structure"
      ? APARTMENT_STRUCTURE_CONFIG[category || ""]
      : undefined;

  const fieldOptions = apartmentConfig
    ? Object.fromEntries(
        apartmentConfig.options
          .filter((option) =>
            Object.prototype.hasOwnProperty.call(options || {}, option)
          )
          .map((option) => [option, options[option]])
      )
    : options;

  
  const isRequired = isFieldRequired(field, category);
  const label = FIELD_LABELS[field] || field;

  if (type === "room-type") {
    return (
      <div className={styles.roomTypeField}>
        <label>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </label>

        <div className={styles.roomType}>
          {Object.entries(fieldOptions  || {}).map(
            ([optionValue, label]) => (
              <button
                key={optionValue}
                type="button"
                className={
                  value === optionValue
                    ? styles.active
                    : ""
                }
                onClick={() => onChange(optionValue)}
              >
                {label as string}
              </button>
            )
          )}
        </div>
      </div>
    );
  }

  if (type === "land_area_in_ares") {
    return (
      <div className={styles.landAreaInAresField}>
        <label>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </label>

        <div className={styles.landAreaInAresInput}>
          <input
            name={field}
            value={value ?? ""}
            placeholder="Površina zemljišta"
            onChange={(e) => onChange(e.target.value)}
            required={isRequired}
            type="number"
          />

          <span>ar</span>
        </div>
      </div>
    );
  }

  if (type === "price") {
    return (
      <div className={styles.priceField}>
        <label>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </label>

        <div className={styles.priceInput}>
          <input
            name={field}
            value={value ?? ""}
            placeholder="Cena"
            onChange={(e) => onChange(e.target.value)}
            required={isRequired}
            type="number"
          />

          <span>EUR</span>
        </div>
      </div>
    );
  }

  if (type === "area") {
    return (
      <div className={styles.areaField}>
        <label>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </label>

        <div className={styles.areaInput}>
          <input
            name={field}
            value={value ?? ""}
            placeholder="Kvadratura"
            onChange={(e) => onChange(e.target.value)}
            required={isRequired}
            type="number"
          />

          <span>m2</span>
        </div>
      </div>
    );
  }

  if (type === "input") {
    return (
      <div className={styles.standardInputField}>
        <label>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </label>

        <input
          className={styles.standardInput}
          name={field}
          value={value ?? ""}
          placeholder={label}
          onChange={(e) => onChange(e.target.value)}
          required={isRequired}
        />
      </div>
    );
  }

  if (type === "integer") {
  return (
    <div className={styles.standardInputField}>
      <label>
        
        {isRequired && (
          <span className={styles.required}>*</span>
        )}
      </label>

      <input
        className={styles.standardInput}
        name={field}
        type="number"
        inputMode="numeric"
        step="1"
        min="0"
        value={value ?? ""}
        placeholder={label}
        onChange={(e) => {
          const inputValue = e.target.value;

          if (inputValue === "") {
            onChange("");
            return;
          }

          if (/^\d+$/.test(inputValue)) {
            onChange(Number(inputValue));
          }
        }}
        required={isRequired}
      />
    </div>
  );
}

  if (type === "textarea") {
    return (
      <CustomTextArea
        name={field}
        value={value ?? ""}
        onChange={onChange}
      />
    );
  }

  if (type === "select") {
    return (
      <CustomSelect
        label={label}
        value={value ?? ""}
        options={options || {}}
        onChange={onChange}
        placeholder="Izaberi"
        required={isRequired}
        searchable={field === "city"}
      />
    );
  }

  if (type === "select-multiple") {
    return (
      <CustomMultiSelect
        label={label}
        value={Array.isArray(value) ? value : []}
        options={options || {}}
        onChange={onChange}
      />
    );
  }

  if (type === "checkbox") {
    return (
      <label className={styles.switchField}>
        <span className={styles.switchLabel}>
          {label}
          {isRequired && (
            <span className={styles.required}>*</span>
          )}
        </span>

        <span className={styles.switch}>
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) =>
              onChange(e.target.checked)
            }
            required={isRequired}
          />

          <span className={styles.slider} />
        </span>
      </label>
    );
  }

  return null;
};

export default DynamicField;