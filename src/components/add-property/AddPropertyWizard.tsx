import { WIZARD_STEPS } from "../../config/wizardSteps";
import { useNavigate } from "react-router-dom";
import style from "./AddPropertyWizard.module.css";
import { useWizard } from "../../hooks/useWizard";
import { usePropertyForm } from "../../hooks/usePropertyForm";
import StepPropertyType from "./steps/StepPropertyType";
import { useChoices } from "../../hooks/useChoices";
import StepCategory from "./steps/StepCategory";
import { StepDescription, StepDetails, StepGallery } from "./steps";
import { useState } from "react";
import StepCount from "./StepCount"
import {
  createProperty,
  addPropertyImages,
} from "../../api/property";




const AddPropertyWizard = () => {
  const {
    currentStep,
    nextStep,
    previousStep,
  } = useWizard(WIZARD_STEPS.length);

  const {
    form,
    updateField,
  } = usePropertyForm();

  const { choices } = useChoices();
  const [images, setImages] = useState<File[]>([]);
  const navigate = useNavigate();
  const handleSubmit = async () => {
    try {
      console.log("SUBMIT DATA:", form);

      const response = await createProperty(form);

      const propertyId = response.data.id;

      if (images.length > 0) {
        await addPropertyImages(propertyId, images);
      }

      navigate(`/property                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          /${propertyId}`);
    } catch (error: any) {
      console.error(
        "PROPERTY CREATE ERROR:",
        error.response?.data || error
      );
    }
  };

  return (
    <div className={style.pageWrapper}> 
      <StepCount
        currentStep={currentStep}
        steps={WIZARD_STEPS}
      />

      {currentStep === 1 && (
        <StepPropertyType
          selectedType={form.type}
          selectedListingType={form.listing_type}

          onListingTypeSelect={(value: string) => {
            updateField("listing_type", value);

            if (value === "stan_na_dan") {
              const firstCategory =
                choices.kategorija_map?.["stan_na_dan"]?.[0] ||
                "stan_na_dan";

              updateField("type", "stan_na_dan");
              updateField("category", firstCategory);
            } else if (form.type === "stan_na_dan") {
              updateField("type", "");
              updateField("category", "");
            }
          }}

          onSelect={(type) => {
            const previousListingType = form.listing_type;

            const firstCategory =
              choices.kategorija_map?.[type]?.[0] || type;

            updateField("type", type);
            updateField("category", firstCategory);

            if (
              type === "stan_na_dan" ||
              firstCategory === "stan_na_dan"
            ) {
              updateField("listing_type", "stan_na_dan");
            } else if (previousListingType === "stan_na_dan") {
              updateField("listing_type", "");
            }
          }}
        />
      )}

      {currentStep === 2 && (
        <StepCategory
            form={form}
            choices={choices}
            updateField={updateField}
          />
      )}

      {currentStep === 3 && (
        <StepDetails
          form={form}
          choices={choices}
          updateField={updateField}
        />
      )}

      {currentStep === 4 && (
        <StepDescription
          form={form}
          choices={choices}
          updateField={updateField}
        />
      )}

      {currentStep === 5 && (
        <StepGallery
          form={form}
          images={images}
          setImages={setImages}
        />
      )}
      <hr className={style.divider} />
      <div className={style.actions}>
  {currentStep > 1 && (
    <button
      type="button"
      className={style.backButton}
      onClick={previousStep}
    >
      Nazad
    </button>
  )}

  <div className={style.actionsRight}>
    {currentStep === WIZARD_STEPS.length && (
      <button
        type="button"
        className={style.draftButton}
      >
        Sačuvaj nacrt
        <span>→</span>
      </button>
    )}

    <button
      type="button"
      className={style.nextButton}
      onClick={
        currentStep === WIZARD_STEPS.length
          ? handleSubmit
          : nextStep
      }
      disabled={
          currentStep === 1
              ? !form.type || !form.listing_type
            : currentStep === 2
              ? !form.type ||
                !form.listing_type ||
                !form.price ||
                !form.area ||
                !form.address ||
                !form.city
            : currentStep === 4
              ? !form.description
            : currentStep === 5
              ? images.length === 0
            : false
        }
      >
      {currentStep === WIZARD_STEPS.length
        ? "Objavi oglas"
        : "Dalje"}

      {currentStep !== WIZARD_STEPS.length && (
        <span>→</span>
      )}
    </button>
  </div>
</div>
    </div>
  );
};

export default AddPropertyWizard;