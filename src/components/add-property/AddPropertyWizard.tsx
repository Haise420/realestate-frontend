
import { WIZARD_STEPS } from "../../config/wizardSteps";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import style from "./AddPropertyWizard.module.css";
import { useWizard } from "../../hooks/useWizard";
import { usePropertyForm } from "../../hooks/usePropertyForm";
import StepPropertyType from "./steps/StepPropertyType";
import { useChoices } from "../../hooks/useChoices";
import StepCategory from "./steps/StepCategory";
import {
  StepDescription,
  StepDetails,
  StepGallery,
} from "./steps";
import StepCount from "./StepCount";
import {
  createProperty,
  addPropertyImages,
  updateProperty,
  getProperty,
  deletePropertyImage,
} from "../../api/property";

import type { PropertyFormData } from "../../types/propertyForm";

type ExistingPropertyImage = {
    id: number;
    image: string;
    is_main: boolean;
    is_thumbnail: boolean;
};
const AddPropertyWizard = () => {
  const { propertyId } = useParams<{ propertyId: string }>();

  const isEditMode = Boolean(propertyId);

  const {
    currentStep,
    nextStep,
    previousStep,
  } = useWizard(WIZARD_STEPS.length);

  const {
    form,
    setForm,
    updateField,
  } = usePropertyForm();

  const { choices } = useChoices();

  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<ExistingPropertyImage[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();

  // Učitavanje postojećeg oglasa
  useEffect(() => {
    if (!propertyId) return;

    const fetchProperty = async () => {
      try {
        setIsLoading(true);

        const response = await getProperty(propertyId);
        const data = response.data;
        
        console.log("PROPERTY DATA:", data);

        const mappedForm: PropertyFormData = {
          type: data.type || "",
          listing_type: data.listing_type || "",
          category: data.category_slug || "",

          apartment_type: data.apartment_type || "",

          price: String(data.price ?? ""),
          title: data.title || "",
          area: String(data.area ?? ""),
          land_area_in_ares: String(data.land_area_in_ares ?? ""),

          country: data.country || "",
          city: data.city || "",
          address: data.address || "",
          located: data.located || "",
          public_transport: data.public_transport || [],

          registered: Boolean(data.registered),
          property_condition: data.property_condition || "",

          total_number_of_rooms: String(
            data.total_number_of_rooms ?? ""
          ),
          bathroom_number: String(data.bathroom_number ?? ""),

          floor: String(data.floor ?? ""),
          floor_level: data.floor_level || "",

          heating_type: data.heating_type || [],
          terrain: data.terrain || "",

          additional_equipment: data.additional_equipment || [],
          technical_equipment: data.technical_equipment || [],
          additional_furnishing: data.additional_furnishing || [],

          sewage_system: data.sewage_system || "",
          hot_water: data.hot_water || "",

          description: data.description || "",
        };

        setForm(mappedForm);

        setExistingImages(data.images || []);

      } catch (error: any) {
        console.error(
          "PROPERTY LOAD ERROR:",
          error.response?.data || error
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId, setForm]);

  // Kategorija i validacija
  const categoryGroup = Object.entries(
    choices.kategorija_map || {}
  ).find(([, subcategories]) =>
    (subcategories as string[]).includes(form.category)
  )?.[0];

  const isAgriculturalLand =
    categoryGroup === "poljoprivredna_zemljista";

  const isStepTwoInvalid =
    !form.type ||
    !form.listing_type ||
    !form.price ||
    (isAgriculturalLand
      ? !form.land_area_in_ares
      : !form.area) ||
    !form.address ||
    !form.city;

  const hasImages =
    images.length > 0 || existingImages.length > 0;

    // Čuvanje oglasa

  // Normalizacija pojedinačnih izbornih polja
  const normalizeSingleChoice = (value: unknown): string => {
    if (Array.isArray(value)) {
      return value[0] == null ? "" : String(value[0]);
    }

    return value == null ? "" : String(value);
  };

  const handleRemoveExistingImage = async (imageId: number) => {
      try {
          await deletePropertyImage(imageId);
          

          setExistingImages((prev) =>
              prev.filter((image) => image.id !== imageId)
          );
      } catch (error) {
          console.error("Greška pri brisanju slike:", error);
      }
  };

  // Normalizacija numeričkih polja
  const normalizeNumber = (
    value: string | number | null | undefined
  ): number | null => {
    if (value === "" || value === null || value === undefined) {
      return null;
    }

    const number = Number(value);

    return Number.isFinite(number) ? number : null;
  };

  // Čuvanje oglasa
  const handleSubmit = async () => {
    try {
      setIsSaving(true);

      const payload = {
        ...form,

        total_number_of_rooms: normalizeNumber(
          form.total_number_of_rooms
        ),

        bathroom_number: normalizeNumber(
          form.bathroom_number
        ),

        floor: normalizeNumber(form.floor),

        area: normalizeNumber(form.area),

        land_area_in_ares: normalizeNumber(
          form.land_area_in_ares
        ),

        floor_level: normalizeSingleChoice(form.floor_level),
        hot_water: normalizeSingleChoice(form.hot_water),
        located: normalizeSingleChoice(form.located),
        property_condition: normalizeSingleChoice(
          form.property_condition
        ),
        sewage_system: normalizeSingleChoice(form.sewage_system),
        terrain: normalizeSingleChoice(form.terrain),
      };

      console.log("PROPERTY SAVE PAYLOAD:", payload);

      if (isEditMode && propertyId) {
        await updateProperty(Number(propertyId), payload);

        if (images.length > 0) {
          await addPropertyImages(Number(propertyId), images);
        }

        navigate(`/nekretnina/${propertyId}`);
        return;
      }

      const response = await createProperty(form);
      const newPropertyId = response.data.id;

      if (images.length > 0) {
        await addPropertyImages(newPropertyId, images);
      }

      navigate(`/nekretnina/${newPropertyId}`);

    } catch (error: any) {
      console.error(
        "PROPERTY SAVE ERROR:",
        error.response?.data || error
      );
    } finally {
      setIsSaving(false);
    }
  };


  if (isLoading) {
    return (
      <div className={style.pageWrapper}>
        <p>Učitavanje oglasa...</p>
      </div>
    );
  }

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
          existingImages={existingImages}
          showPreview={showPreview}
          onRemoveExisting={handleRemoveExistingImage}
        />
      )}

      <hr className={style.divider} />

      <div className={style.actions}>
        {currentStep > 1 && (
          <button
            type="button"
            className={style.backButton}
            onClick={() => {
              if (currentStep === 5 && showPreview) {
                setShowPreview(false);
              } else {
                previousStep();
              }
            }}
          >
            {currentStep === 5 && showPreview
              ? "Nazad na galeriju"
              : "Nazad"}
          </button>
        )}

        <div className={style.actionsRight}>
          {currentStep === WIZARD_STEPS.length && (
            <button
              type="button"
              className={`${style.draftButton} ${style.desktopWizardButton}`}
            >
              Sačuvaj nacrt
              <span>→</span>
            </button>
          )}

          {/* Desktop navigacija */}
          <button
            type="button"
            className={`${style.nextButton} ${style.desktopWizardButton}`}
            onClick={
              currentStep === WIZARD_STEPS.length
                ? handleSubmit
                : nextStep
            }
            disabled={
              isSaving ||
              (currentStep === 1
                ? !form.type || !form.listing_type
                : currentStep === 2
                ? isStepTwoInvalid
                : currentStep === 4
                ? !form.description
                : currentStep === 5
                ? !hasImages
                : false)
            }
          >
            {isSaving
              ? "Čuvanje..."
              : currentStep === WIZARD_STEPS.length
              ? isEditMode
                ? "Sačuvaj izmene"
                : "Objavi oglas"
              : "Dalje"}

            {currentStep !== WIZARD_STEPS.length && (
              <span>→</span>
            )}
          </button>

          {/* Mobilna navigacija za korake 1–4 */}
          {currentStep < 5 && (
            <button
              type="button"
              className={`${style.nextButton} ${style.mobileWizardButton}`}
              onClick={nextStep}
              disabled={
                currentStep === 1
                  ? !form.type || !form.listing_type
                  : currentStep === 2
                  ? isStepTwoInvalid
                  : currentStep === 4
                  ? !form.description
                  : false
              }
            >
              Dalje
              <span>→</span>
            </button>
          )}

          {/* Mobilna navigacija za poslednji korak */}
          {currentStep === 5 && (
            <button
              type="button"
              className={`${style.nextButton} ${style.mobileWizardButton}`}
              onClick={() => {
                if (showPreview) {
                  handleSubmit();
                } else {
                  setShowPreview(true);
                }
              }}
              disabled={!hasImages || isSaving}
            >
              {isSaving
                ? "Čuvanje..."
                : showPreview
                ? isEditMode
                  ? "Sačuvaj izmene"
                  : "Objavi oglas"
                : "Pregled oglasa"}
              <span>→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddPropertyWizard;
