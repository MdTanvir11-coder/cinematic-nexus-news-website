import { ElementType, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "scale";
  delay?: number;
  as?: ElementType;
}

const variantClass: Record<string, string> = {
  up: "reveal",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
};

export default function Reveal({ children, className = "", variant = "up", delay = 0, as = "div" }: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();
  const Tag: ElementType = as;

  return (
    <Tag
      ref={ref}
      className={`${variantClass[variant]} ${isVisible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
