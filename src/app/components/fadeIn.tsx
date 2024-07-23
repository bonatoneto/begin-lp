'use client'

import { useState, useEffect, useRef } from 'react';
import { HTMLMotionProps, motion } from 'framer-motion';

type FadeDirection = 'up' | 'down' | 'left' | 'right' | 'none';

type FadeInProps = {
  duration?: number;
  delay?: number;
  direction?: FadeDirection;
  reverseOnExit?: boolean;
} & HTMLMotionProps<'div'>;

export function FadeIn(props: FadeInProps) {
  const {
    duration = 0.3,
    children,
    delay,
    direction = 'none',
    reverseOnExit,
    ...other
  } = props;

  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const directionSettings = {
    up: { initial: { y: 20, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    down: { initial: { y: -20, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    left: { initial: { x: 20, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    right: { initial: { x: -20, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    none: { initial: { opacity: 0 }, animate: { opacity: 1 } },
  };

  const motionProps = directionSettings[direction];

  return (
    <motion.div
      ref={ref}
      initial={motionProps.initial}
      animate={isInView ? motionProps.animate : motionProps.initial}
      exit={reverseOnExit ? motionProps.initial : undefined}
      transition={{ duration, delay }}
      {...other}
    >
      {children}
    </motion.div>
  );
}
