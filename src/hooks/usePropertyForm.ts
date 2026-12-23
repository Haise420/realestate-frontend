
import { useCallback, useState } from "react";
import { INITIAL_FORM } from "../config/initialForm";
import type { PropertyFormData } from "../types/propertyForm";

export const usePropertyForm = () => {
  const [form, setForm] = useState<PropertyFormData>(INITIAL_FORM);

  const updateField = useCallback(
    <K extends keyof PropertyFormData>(
      field: K,
      value: PropertyFormData[K]
    ) => {
      setForm((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    []
  );

  const resetForm = () => {
    setForm(INITIAL_FORM);
  };

  return {
    form,
    setForm,
    updateField,
    resetForm,
  };
};
