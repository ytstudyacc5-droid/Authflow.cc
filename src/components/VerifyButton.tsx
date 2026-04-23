"use client";

import { motion } from "framer-motion";

interface VerifyButtonProps {
  guildId: string;
}

export default function VerifyButton({ guildId }: VerifyButtonProps) {
  return (
    <motion.a
      href={`/api/auth/login?guild=${encodeURIComponent(guildId)}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center justify-center rounded-xl bg-[#5865F2] px-7 py-3 font-bold text-white shadow-lg shadow-[#5865F2]/40 transition-all hover:shadow-[#5865F2]/60"
    >
      Verify with Discord
    </motion.a>
  );
}
