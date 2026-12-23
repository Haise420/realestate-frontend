import DynamicField from "./DynamicField";
import { FIELD_LABELS } from "../../../config/fieldLabels";
import { FIELD_TYPES } from "../../../config/fieldTypes";
import type { PropertyFormData } from "../../../types/propertyForm";
import {
  APARTMENT_TYPE_TO_CATEGORY,
} from "../../../config/apartmentCategoryMap";
import styles from "./DynamicSection.module.css";

type DynamicSectionProps = {
  section: {
    section: string;
    groups: {
      fields: (keyof PropertyFormData)[];
      columns: number;
    }[];
  };
  categoryGroup?: string | null;
  form: PropertyFormData;
  choices: any;
  updateField: <K extends keyof PropertyFormData>(
    field: K,
    value: PropertyFormData[K]
  ) => void;
  fieldClassNames?: Partial<
    Record<keyof PropertyFormData, string>
  >;
};

const DynamicSection = ({
  section,
  form,
  choices,
  updateField,
  fieldClassNames,
  categoryGroup,
}: DynamicSectionProps) => {
  return (
    <section>
      <h3>{section.section}</h3>

      {section.groups.map((group, groupIndex) => (
        <div
          key={groupIndex}
          className={`${styles.fieldGroup} ${
            styles[`columns${group.columns}`]
          }`}
        >
          {group.fields.map((field) => {
            const type = FIELD_TYPES[field];

            const isCustomField =
              type === "select" ||
              type === "textarea" ||
              type === "input" ||
              type === "room-type" ||
              type === "price" ||
              type === "area" ||
              type === "land_area_in_ares" ||
              type === "select-multiple";

            if (isCustomField) {
              return (
                <DynamicField
                  key={field}
                  field={field}
                  value={form[field]}
                  choices={choices}
                  category={categoryGroup || form.category}
                  onChange={(value) => {
                    updateField(field, value);

                    if (
                      field === "apartment_type"
                    ) {
                      const category =
                        APARTMENT_TYPE_TO_CATEGORY[value];

                      if (category) {
                        updateField(
                          "category",
                          category
                        );
                      }
                    }
                  }}
                />
              );
            }

            return (
              <div
                key={field}
                className={
                  fieldClassNames?.[field] || ""
                }
              >
                <label>
                  {FIELD_LABELS[field] || field}
                </label>

                <DynamicField
                  field={field}
                  value={form[field]}
                  choices={choices}
                  category={categoryGroup || form.category}
                  onChange={(value) =>
                    updateField(field, value)
                  }
                />
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
};

export default DynamicSection;