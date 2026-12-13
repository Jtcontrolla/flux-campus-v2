"use client";

import { useRef } from "react";
import { useReveal } from "./useReveal";

// Wraps server-rendered markup and activates every [data-anim] inside it.
export default function RevealScope({ as: Tag = "div", children, ...props }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
}
