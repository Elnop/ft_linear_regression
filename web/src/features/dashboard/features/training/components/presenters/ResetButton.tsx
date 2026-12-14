type ResetButtonProps = {
  disabled: boolean;
  onReset: () => void;
};

export function ResetButton({ disabled, onReset }: ResetButtonProps) {
  return (
    <button
      type="button"
      className="button-icon"
      onClick={onReset}
      disabled={disabled}
      aria-label="Effacer le mur"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
      </svg>
    </button>
  );
}
