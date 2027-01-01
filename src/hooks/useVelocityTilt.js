import { useCallback, useRef } from 'react';

export default function useVelocityTilt(onSwipe) {
  const drag = useRef(null);
  const onSwipeRef = useRef(onSwipe);
  onSwipeRef.current = onSwipe;

  const reset = useCallback((element) => {
    if (element) {
      element.style.setProperty('--tilt-angle', '0deg');
      delete element.dataset.velocityActive;
    }
    drag.current = null;
  }, []);

  const onPointerDown = useCallback(
    (event) => {
      if (
        event.button !== 0 ||
        (event.target instanceof Element && event.target.closest('button, a'))
      ) {
        return;
      }

      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        distanceX: 0,
        element: event.currentTarget,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [],
  );

  const onPointerMove = useCallback((event) => {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;

    const elapsed = Math.max(1, event.timeStamp - current.lastTime);
    const velocity = (event.clientX - current.lastX) / elapsed;
    current.distanceX = event.clientX - current.startX;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const angle = Math.max(-1.1, Math.min(1.1, velocity * 0.6));
      current.element.style.setProperty('--tilt-angle', `${angle}deg`);
      current.element.dataset.velocityActive = 'true';
    }
  }, []);

  const onPointerUp = useCallback(
    (event) => {
      const current = drag.current;
      if (!current || current.pointerId !== event.pointerId) return;

      const distance = current.distanceX;
      reset(current.element);
      if (Math.abs(distance) >= 48) {
        onSwipeRef.current?.(distance < 0 ? 1 : -1);
      }
    },
    [reset],
  );

  const onPointerCancel = useCallback(
    (event) => reset(event.currentTarget),
    [reset],
  );

  return {
    'data-velocity-tilt': '',
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onLostPointerCapture: onPointerCancel,
  };
}
