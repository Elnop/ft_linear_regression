import { videoUrl } from '@/features/docs/lib/videoUrl.ts';

type SourceLinkProps = {
  id: string;
  tag: string;
  title: string;
};

export function SourceLink({ id, tag, title }: SourceLinkProps) {
  return (
    <li>
      <a className="documentation-link" href={videoUrl(id)} target="_blank" rel="noreferrer">
        {tag} · {title} ↗
      </a>
    </li>
  );
}
