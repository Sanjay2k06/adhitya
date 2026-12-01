"use client";

import * as React from "react";
import { motion } from "framer-motion";

export function HeroHomeMotionWrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const [triggerKey, setTriggerKey] = React.useState(0);

  React.useEffect(() => {
    const onExit = () => {
      setTriggerKey((k) => k + 1);
    };
    window.addEventListener("ao-splash-exit", onExit);
    return () => window.removeEventListener("ao-splash-exit", onExit);
  }, []);

  return (
    <motion.div
      key={triggerKey}
      initial={{ opacity: 0.85, scale: 1.045, x: 36 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
