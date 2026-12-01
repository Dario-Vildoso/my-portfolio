import { useEffect, useRef, useState } from 'react';

function getFallbackHeight(desktopHeight, mobileHeight) {
  if (typeof window !== 'undefined' && window.innerWidth <= 680) {
    return mobileHeight;
  }

  return desktopHeight;
}

export default function useSectionMount({ desktopHeight, mobileHeight = desktopHeight }) {
  const sectionRef = useRef(null);
  const isBrowser = typeof window !== 'undefined';
  const initialMountState = !isBrowser;
  const [isMounted, setIsMounted] = useState(initialMountState);
  const [measuredHeight, setMeasuredHeight] = useState(null);
  const [fallbackHeight, setFallbackHeight] = useState(
    () => getFallbackHeight(desktopHeight, mobileHeight),
  );
  const isMountedRef = useRef(initialMountState);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === 'undefined') {
      isMountedRef.current = true;
      setIsMounted(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;

      isMountedRef.current = entry.isIntersecting;
      setIsMounted(entry.isIntersecting);
    });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (measuredHeight !== null) return undefined;

    const updateFallbackHeight = () => {
      setFallbackHeight(getFallbackHeight(desktopHeight, mobileHeight));
    };

    window.addEventListener('resize', updateFallbackHeight);
    return () => window.removeEventListener('resize', updateFallbackHeight);
  }, [desktopHeight, measuredHeight, mobileHeight]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!isMounted || !section) return undefined;

    const measureHeight = () => {
      if (!isMountedRef.current) return;

      const nextHeight = section.getBoundingClientRect().height;
      if (nextHeight <= 0) return;

      setMeasuredHeight((currentHeight) => (
        currentHeight !== null && Math.abs(currentHeight - nextHeight) < 1
          ? currentHeight
          : nextHeight
      ));
    };

    measureHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureHeight);
      return () => window.removeEventListener('resize', measureHeight);
    }

    const resizeObserver = new ResizeObserver(measureHeight);
    resizeObserver.observe(section);
    return () => resizeObserver.disconnect();
  }, [isMounted]);

  const reservedHeight = measuredHeight ?? fallbackHeight;

  return {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle: isMounted ? undefined : { height: `${reservedHeight}px` },
  };
}
