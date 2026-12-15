type PredictErrorsProps = {
  id: string;
  invalid: boolean;
  outOfRange: boolean;
};

export function PredictErrors({ id, invalid, outOfRange }: PredictErrorsProps) {
  return (
    <>
      {invalid && (
        <span id={`${id}-error`} className="predict-error" role="alert">
          kilométrage invalide : un nombre positif, sans signe ni exposant
        </span>
      )}
      {outOfRange && (
        <span className="predict-error" role="status">
          prix hors de l'échelle affichable pour ce kilométrage
        </span>
      )}
    </>
  );
}
