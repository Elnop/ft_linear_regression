import { CLI } from '@/features/docs/ProjectCardsContent.ts';
import '@/features/docs/styles/cards.css';
import '@/features/docs/styles/code.css';

export function CliCard() {
  return (
    <article className="documentation-card">
      <h3>La CLI</h3>
      <p>Partie obligatoire, Node ≥ 22.18, sans build ni dépendance à l'exécution.</p>
      <pre className="documentation-code documentation-shell" tabIndex={0}>
        {CLI}
      </pre>
    </article>
  );
}
