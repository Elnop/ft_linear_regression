import { ResetButton } from '@/features/dashboard/features/training/components/presenters/ResetButton.tsx';
import { TrainButton } from '@/features/dashboard/features/training/components/presenters/TrainButton.tsx';

type TrainingButtonsProps = {
  disabled: boolean;
  active: boolean;
  onTrain: () => void;
  onReset: () => void;
};

export function TrainingButtons({ disabled, active, onTrain, onReset }: TrainingButtonsProps) {
  return (
    <div className="bar-buttons">
      <TrainButton disabled={disabled || active} onTrain={onTrain} />
      <ResetButton disabled={disabled} onReset={onReset} />
    </div>
  );
}
