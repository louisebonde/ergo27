"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import "./cta.css";

const MotionLink = motion.create(Link);
const MotionButton = motion.button;

const backgroundVariants = {
  initial: { width: "0%" },
  hover: { width: "100%" },
};

const textVariants = {
  primary: {
    initial: { color: "var(--color-primary)" },
    hover: { color: "var(--color-white)" },
  },
  secondary: {
    initial: { color: "var(--color-white)" },
    hover: { color: "var(--color-primary)" },
  },
};

function CTA({ text = "Login", variant = "primary", href, type = "button", ...props }) {
  const className = `cta cta--${variant}`;

  const content = (
    <>
      {variant === "primary" && <motion.span className="cta_background--primary" variants={backgroundVariants} transition={{ duration: 0.3, ease: "easeOut" }} />}

      {variant === "secondary" && <motion.span className="cta_background--secondary" variants={backgroundVariants} transition={{ duration: 0.3, ease: "easeOut" }} />}

      <motion.h4 variants={textVariants[variant]} transition={{ duration: 0.3, ease: "easeOut" }}>
        {text}
      </motion.h4>
    </>
  );

  const sharedProps = {
    className,
    initial: "initial",
    whileHover: "hover",
    ...props,
  };

  if (href) {
    return (
      <MotionLink href={href} {...sharedProps}>
        {content}
      </MotionLink>
    );
  }

  return (
    <MotionButton type={type} {...sharedProps}>
      {content}
    </MotionButton>
  );
}

export default CTA;
