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
  return (
    <div className={styles.stepCount}>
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

                <span className={styles.label}>{step.label}</span>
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
  );
};

export default StepCount;