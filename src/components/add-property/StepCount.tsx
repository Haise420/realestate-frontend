
import styles from "./StepCount.module.css";

type Step = {
  id: number;
  key: string;
  label: string;
};

type StepCountProps = {
  currentStep: number;
  steps: readonly Step[];
};

const StepCount = ({ currentStep, steps }: StepCountProps) => {
  const currentLabel =
    steps.find((step) => step.id === currentStep)?.label || "";

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className={styles.stepCount}>
      {/* Desktop stepper */}
      <div className={styles.desktopSteps}>
        {steps.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div className={styles.stepWrapper} key={step.id}>
              <div
                className={`${styles.step} ${
                  isActive ? styles.active : ""
                } ${isCompleted ? styles.completed : ""}`}
              >
                <span className={styles.number}>
                  {isCompleted ? "✓" : step.id}
                </span>

                <span className={styles.label}>
                  {step.label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`${styles.line} ${
                    isCompleted ? styles.lineCompleted : ""
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile stepper */}
      <div className={styles.mobileProgress}>
        <div className={styles.mobileProgressHeader}>
          <div>
            <span className={styles.mobileEyebrow}>
              KORAK {currentStep}
            </span>

            <strong>{currentLabel}</strong>
          </div>

          <span className={styles.mobileCounter}>
            {currentStep} / {steps.length}
          </span>
        </div>

        <div
          className={styles.mobileTrack}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-label={`Korak ${currentStep} od ${steps.length}`}
        >
          <div
            className={styles.mobileFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default StepCount;
