import { useCallback, useRef } from 'react';

export default function useMagneticPointer() {
  const activeElement = useRef(null);

  const resetElement = useCallback((element) => {
    if (!element) return;
    element.style.setProperty('--mag-x', '0px');
    element.style.setProperty('--mag-y', '0px');
    element.style.setProperty('--mag-label-x', '0px');
    element.style.setProperty('--mag-label-y', '0px');
    delete element.dataset.magneticActive;
  }, []);

  const reset = useCallback(() => {
    resetElement(activeElement.current);
    activeElement.current = null;
  }, [resetElement]);

  const onPointerMove = useCallback(
    (event) => {
      const element =
        event.target instanceof Element ? event.target.closest('[data-magnetic]') : null;
      const supportsHover =
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (
        event.pointerType !== 'mouse' ||
        !supportsHover ||
        !element ||
        !event.currentTarget.contains(element) ||
        element.matches(':focus-within')
      ) {
        reset();
        return;
      }

      if (activeElement.current && activeElement.current !== element) {
        resetElement(activeElement.current);
      }

      const bounds = element.getBoundingClientRect();
      const offsetX = event.clientX - (bounds.left + bounds.width / 2);
      const offsetY = event.clientY - (bounds.top + bounds.height / 2);

      if (Math.hypot(offsetX, offsetY) > 80) {
        reset();
        return;
      }

      const x = Math.max(-4, Math.min(4, (offsetX / bounds.width) * 8));
      const y = Math.max(-4, Math.min(4, (offsetY / bounds.height) * 8));
      element.style.setProperty('--mag-x', `${x}px`);
      element.style.setProperty('--mag-y', `${y}px`);
      element.style.setProperty('--mag-label-x', `${-x * 0.15}px`);
      element.style.setProperty('--mag-label-y', `${-y * 0.15}px`);
      element.dataset.magneticActive = 'true';
      activeElement.current = element;
    },
    [reset, resetElement],
  );

  const onFocusCapture = useCallback(
    (event) => {
      const element =
        event.target instanceof Element ? event.target.closest('[data-magnetic]') : null;
      reset();
      if (element) resetElement(element);
    },
    [reset, resetElement],
  );

  return {
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
    onFocusCapture,
  };
}
