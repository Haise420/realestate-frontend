import { CATEGORY_FIELDS } from "../../../config/formConfig";
import CategorySelect from "../fields/CategorySelect";
import DynamicSection from "../fields/DynamicSection";
import styles from "./StepCategory.module.css";
import keyIcon from "../../../assets/images/key-icon.png";
import { formatPropertyType } from "../../../utils/formatText";
import { APARTMENT_STRUCTURE_CONFIG } from "../../../config/apartmentCategoryMap";
import { useEffect } from "react";

const getCategoryGroup = (
  category: string,
  choices: any
) => {
  for (const [group, subcategories] of Object.entries(
    choices.kategorija_map || {}
  )) {
    if ((subcategories as string[]).includes(category)) {
      return group;
    }
  }

  return null;
};

type StepCategoryProps = {
  form: any;
  choices: any;
  updateField: any;
};

const fieldClassNames = {
  price: styles.price,
  area: styles.area,
  city: styles.city,
  address: styles.address,
  land_area_in_ares: styles.landAreaInAres,
};

const StepCategory = ({
  form,
  choices,
  updateField,
}: StepCategoryProps) => {
  const group =
    getCategoryGroup(form.category, choices) || form.type;

  const sections = CATEGORY_FIELDS[group] || [];

  const basicSections = sections.filter(
    (section: any) =>
      section.section === "Osnovni podaci" ||
      section.section === "Lokacija"
  );

  
useEffect(() => {
  const config = APARTMENT_STRUCTURE_CONFIG[form.category];

  if (!config) {
    if (form.structure) {
      updateField("structure", "");
    }
    return;
  }

  if (
    !config.options.includes(form.apartment_type) &&
    form.apartment_type !== config.defaultValue
  ) {
    updateField("apartment_type", config.defaultValue);
  }
}, [
  form.category,
  form.apartment_type,
  form.structure,
  updateField,
]);


  return (
    <section>
      <div className={styles.basicInfoWrap}>
        <div className={styles.basicInfo}>
          <h2>Osnovne Informacije</h2>
          <p>
            Unesite osnovne podatke o nekretnini koju oglašavate.
          </p>
        </div>

        <div className={styles.propertyInfo}>
          <img src={keyIcon} alt="" />

          <p>
            Vrsta oglasa:{" "}
            {form.listing_type === "prodaja"
              ? "Prodaja"
              : form.listing_type === "iznajmljivanje"
              ? "Izdavanje"
              : form.listing_type === "stan_na_dan"
              ? "Stan na dan"
              : "-"}
          </p>

          <hr className={styles.divider} />

          <img src={keyIcon} alt="" />

          <p>
            Tip nekretnine:{" "}
            {formatPropertyType(form.type)}
          </p>
        </div>
      </div>

      <h3>Kategorija</h3>

      <CategorySelect
        category={form.category}
        choices={choices}
        onChange={(category) => {
        const newType =
          getCategoryGroup(category, choices) || form.type;

        updateField("category", category);
        updateField("type", newType);

        const apartmentConfig =
          APARTMENT_STRUCTURE_CONFIG[category];

        updateField(
          "structure",
          apartmentConfig?.defaultValue || ""
        );
      }}
      />

      {basicSections.map((section: any) => (
        <DynamicSection
          key={section.section}
          section={section}
          form={form}
          choices={choices}
          updateField={updateField}
          fieldClassNames={fieldClassNames}
        />
      ))}
    </section>
  );
};

export default StepCategory;