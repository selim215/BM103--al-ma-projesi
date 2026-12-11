import React, { useEffect, useRef, useState } from 'react';

/* ──────────────────────────────────────────────────────────────────────────
   Sheet presence · the site-wide "Apple panel" motion.

   Wrap any overlay component whose root is a full-screen scrim with the
   panel as its first child. The wrapper keeps the last open props alive
   while the closing animation plays, then unmounts. Motion lives in CSS
   (index.css, .sy-presence) and respects prefers-reduced-motion.

   Variants:
     dialog – scrim fades and blurs the page; the panel rises and settles
     page   – a full-screen page fades in while its content lifts into place
   ────────────────────────────────────────────────────────────────────────── */

export type PresenceVariant = 'dialog' | 'page';

const CLOSE_MS = 280;

export function useSheetPresence(open: boolean, ms = CLOSE_MS) {
  const [state, setState] = useState<'open' | 'closing' | 'closed'>(open ? 'open' : 'closed');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    if (open) {
      setState('open');
    } else {
      setState((s) => (s === 'closed' ? 'closed' : 'closing'));
      timer.current = window.setTimeout(() => setState('closed'), ms);
    }
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [open, ms]);

  return state;
}

export function withSheetPresence<P extends object>(
  Inner: React.ComponentType<P>,
  isOpen: (props: P) => boolean,
  variant: PresenceVariant = 'dialog'
): React.FC<P> {
  const Wrapped: React.FC<P> = (props) => {
    const open = isOpen(props);
    const state = useSheetPresence(open);
    const lastOpenProps = useRef<P>(props);
    if (open) lastOpenProps.current = props;

    if (state === 'closed') return null;
    const renderProps = open ? props : lastOpenProps.current;

    return (
      <div className="sy-presence" data-state={state} data-variant={variant}>
        <Inner {...renderProps} />
      </div>
    );
  };
  Wrapped.displayName = `WithSheetPresence(${Inner.displayName || Inner.name || 'Component'})`;
  return Wrapped;
}
