import { useState } from "react";

export const useWizard = (totalSteps: number) => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    setCurrentStep((step) => Math.min(step + 1, totalSteps));
  };

  const previousStep = () => {
    setCurrentStep((step) => Math.max(step - 1, 1));
  };

  return {
    currentStep,
    nextStep,
    previousStep,
  };
};