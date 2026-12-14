import { CliCard } from '@/features/docs/components/presenters/CliCard.tsx';
import { ProjectStructureCard } from '@/features/docs/components/presenters/ProjectStructureCard.tsx';

export function ProjectCards() {
  return (
    <div className="documentation-grid">
      <CliCard />
      <ProjectStructureCard />
    </div>
  );
}
