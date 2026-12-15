import { stepId, stepNumber } from '@/features/docs/lib/sections.ts';
import { scrollToElement } from '@/shared/features/scroll/lib/scrollToElement.ts';

type TableOfContentsLinkProps = {
  title: string;
  index: number;
  prefix: string;
};

export function TableOfContentsLink({ title, index, prefix }: TableOfContentsLinkProps) {
  return (
    <li>
      <a
        href={`#${stepId(prefix, index)}`}
        onClick={(event) => {
          event.preventDefault();
          scrollToElement(stepId(prefix, index));
        }}
      >
        <span>{stepNumber(index)}</span>
        {title}
      </a>
    </li>
  );
}
