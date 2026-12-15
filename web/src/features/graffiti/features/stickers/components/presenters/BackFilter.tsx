type BackFilterProps = { id: string };

export function BackFilter({ id }: BackFilterProps) {
  return (
    <filter id={`${id}-back`} x="-20%" y="-20%" width="140%" height="140%">
      <feFlood floodColor="#ece7dc" />
      <feComposite in2="SourceAlpha" operator="in" />
      <feDropShadow dx="0" dy="0" stdDeviation="1.6" floodOpacity="0.6" />
    </filter>
  );
}
