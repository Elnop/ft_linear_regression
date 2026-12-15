import { SourceLink } from '@/features/docs/components/presenters/SourceLink.tsx';
import { VIDEOS } from '@/features/docs/SourcesContent.ts';
import '@/features/docs/styles/cards.css';

export function SourcesCard() {
  return (
    <article className="documentation-card">
      <h3>Sources</h3>
      <p>
        La partie théorique suit l'ordre de la série de vidéos de Guillaume Saint-Cirgue (Machine
        Learnia) sur les bases du machine learning :
      </p>
      <ul className="documentation-sources">
        {Object.values(VIDEOS).map((video) => (
          <SourceLink key={video.id} {...video} />
        ))}
      </ul>
      <p>Les notions mathématiques, la normalisation et la vérification sont propres au projet.</p>
    </article>
  );
}
