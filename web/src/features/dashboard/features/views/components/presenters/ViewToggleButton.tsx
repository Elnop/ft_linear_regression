import { ToggleIcon } from '@/features/dashboard/features/views/components/presenters/ToggleIcon.tsx';
import type { View } from '@/features/dashboard/shared/features/dashboard-state/DashboardTypes.ts';

type ViewToggleButtonProps = {
  view: View;
  label: string;
  title: string;
  icon: string;
  pressed: boolean;
  onToggle: (view: View) => void;
};

export function ViewToggleButton({
  view,
  label,
  title,
  icon,
  pressed,
  onToggle,
}: ViewToggleButtonProps) {
  return (
    <button
      type="button"
      className="head-button view-toggle glass dashboard-hit"
      aria-pressed={pressed}
      onClick={() => onToggle(view)}
      title={title}
    >
      {label}
      <ToggleIcon path={icon} />
    </button>
  );
}
