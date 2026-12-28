import { useState } from 'react';
import { flushSync } from 'react-dom';
import type { Choice } from '@/components/Feelings';
import { goToSite } from '@/components/Work';
import { hasOption } from '@/lib/a11y';

export const isStill = () => hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A feeling opens the site that was built around it and moves the page there. The same in all the directions. */
export function useStory() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(0);
  const choose = (next: Choice) => {
    flushSync(() => {
      setChoice(next);
      if (next !== 'unsure') setOpen(next);
    });
    if (next !== 'unsure') goToSite(next);
  };
  return { choice, open, setOpen, choose };
}
