"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface HoverAnimationProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: "scale" | "lift" | "tilt" | "glow" | "bounce";
  scale?: number;
  y?: number;
  rotateX?: number;
  rotateY?: number;
}

const HoverAnimation: React.FC<HoverAnimationProps> = ({
  children,
  className = "",
  hoverEffect = "scale",
  scale = 1.05,
  y = -5,
  rotateX = 5,
  rotateY = 5,
}) => {
  const getHoverVariants = () => {
    switch (hoverEffect) {
      case "scale":
        return {
          whileHover: { scale },
          transition: { type: "spring" as const, stiffness: 300, damping: 20 },
        };
      case "lift":
        return {
          whileHover: { y },
          transition: { type: "spring" as const, stiffness: 300, damping: 20 },
        };
      case "tilt":
        return {
          whileHover: { rotateX, rotateY },
          transition: { type: "spring" as const, stiffness: 300, damping: 20 },
        };
      case "glow":
        return {
          whileHover: {
            scale: 1.02,
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
          },
          transition: { type: "spring" as const, stiffness: 300, damping: 20 },
        };
      case "bounce":
        return {
          whileHover: { scale },
          whileTap: { scale: 0.95 },
          transition: { type: "spring" as const, stiffness: 400, damping: 10 },
        };
      default:
        return {};
    }
  };

  return (
    <motion.div className={className} {...getHoverVariants()}>
      {children}
    </motion.div>
  );
};

export default HoverAnimation;
