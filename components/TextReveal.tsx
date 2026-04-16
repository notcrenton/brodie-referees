"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Scroll-driven word-by-word text reveal.
 * Each word's opacity is mapped to the scroll progress through the container.
 * Words at the start reveal first; words at the end reveal last.
 * Matches the brodierec.com/league/about pattern.
 */

type Props = {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  fromOpacity?: number;
};

export default function TextReveal({
  children,
  className,
  style,
  fromOpacity = 0.15,
}: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = children.split(/\s+/).filter(Boolean);

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            fromOpacity={fromOpacity}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  fromOpacity,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  fromOpacity: number;
}) {
  const opacity = useTransform(progress, range, [fromOpacity, 1]);
  return (
    <motion.span
      style={{ opacity, display: "inline-block", marginRight: "0.28em" }}
    >
      {children}
    </motion.span>
  );
}
