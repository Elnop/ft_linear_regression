import { DOCUMENTATION_ID } from '@/shared/features/documentation/DocumentationConfig.ts';
import { scrollToElement } from '@/shared/features/scroll/lib/scrollToElement.ts';

export function scrollToDocumentation(): void {
  scrollToElement(DOCUMENTATION_ID);
}
