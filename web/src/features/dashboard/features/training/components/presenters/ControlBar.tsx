import { LearningRateSlider } from '@/features/dashboard/features/training/components/presenters/LearningRateSlider.tsx';
import { TrainingButtons } from '@/features/dashboard/features/training/components/presenters/TrainingButtons.tsx';
import '@/features/dashboard/features/training/training.css';

type ControlBarProps = {
  disabled: boolean;
  training: { active: boolean; onTrain: () => void; onReset: () => void };
  learningRate: { value: number; onChange: (learningRate: number) => void; warn: boolean };
};

export function ControlBar({ disabled, training, learningRate }: ControlBarProps) {
  return (
    <div className="dashboard-bar glass dashboard-hit" role="group" aria-label="Entraînement">
      <TrainingButtons
        disabled={disabled}
        active={training.active}
        onTrain={training.onTrain}
        onReset={training.onReset}
      />

      <LearningRateSlider
        disabled={disabled}
        value={learningRate.value}
        onChange={learningRate.onChange}
      />

      <span
        className="training-hint"
        role="status"
        style={{ visibility: learningRate.warn ? 'visible' : 'hidden' }}
      >
        {learningRate.warn ? 'ça va couler partout…' : ''}
      </span>
    </div>
  );
}
