import React, { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up',
  threshold = 0.1
}) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const getTransform = () => {
    if (isVisible) return 'translate-x-0 translate-y-0 scale-100 opacity-100 blur-0';
    switch (direction) {
      case 'up':
        return 'translate-y-8 opacity-0 blur-[2px]';
      case 'down':
        return '-translate-y-8 opacity-0 blur-[2px]';
      case 'left':
        return 'translate-x-8 opacity-0 blur-[2px]';
      case 'right':
        return '-translate-x-8 opacity-0 blur-[2px]';
      case 'scale':
        return 'scale-95 opacity-0 blur-[2px]';
      default:
        return 'translate-y-8 opacity-0 blur-[2px]';
    }
  };

  return (
    <div
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${getTransform()} ${className}`}
    >
      {children}
    </div>
  );
}
