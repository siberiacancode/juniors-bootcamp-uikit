import type { RefObject } from 'react';

import { useIsomorphicLayoutEffect } from '@siberiacancode/reactuse';
import { useState } from 'react';

export type PresenceStatus = 'ending' | 'idle' | 'starting' | undefined;

export interface UsePresenceReturn {
  mounted: boolean;
  status: PresenceStatus;
}

export const usePresence = (
  present: boolean,
  ref: RefObject<HTMLElement | null>
): UsePresenceReturn => {
  const [mounted, setMounted] = useState(present);
  const [status, setStatus] = useState<PresenceStatus>(present ? 'idle' : undefined);

  useIsomorphicLayoutEffect(() => {
    if (present && !mounted) {
      setMounted(true);
      setStatus('starting');
      return;
    }

    if (!present && mounted && status !== 'ending') {
      setStatus('ending');
    }
  }, [present, mounted, status]);

  useIsomorphicLayoutEffect(() => {
    if (!present || status !== 'starting') return;

    const frame = requestAnimationFrame(() => {
      setStatus('idle');
    });

    return () => cancelAnimationFrame(frame);
  }, [present, status]);

  useIsomorphicLayoutEffect(() => {
    if (present || status !== 'ending') return;
    const node = ref.current;
    if (!node || typeof node.getAnimations !== 'function') {
      setMounted(false);
      setStatus(undefined);
      return;
    }
    const animations = node.getAnimations();
    if (!animations.length) {
      setMounted(false);
      setStatus(undefined);
      return;
    }

    let cancelled = false;

    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (cancelled) return;

      setMounted(false);
      setStatus(undefined);
    });

    return () => {
      cancelled = true;
    };
  }, [present, status, ref]);

  return {
    mounted,
    status
  };
};
