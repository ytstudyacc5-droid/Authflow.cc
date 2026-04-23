"use client";

import { motion } from "framer-motion";

export default function SuccessCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      className="mx-auto w-full max-w-xl rounded-2xl border border-brand-accent/40 bg-brand-surface p-10 text-center shadow-2xl shadow-brand-accent/20"
    >
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-accent/10 ring-2 ring-brand-accent/40">
        <svg width="48" height="48" viewBox="0 0 52 52" fill="none">
          <path
            className="draw-check"
            d="M14 27L23 36L39 17"
            stroke="#00d4ff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="text-4xl font-black text-white">Verification Complete</h1>
      <p className="mt-3 text-brand-muted">
        You&apos;ve been added to the server. You may close this tab.
      </p>
    </motion.div>
  );
}
