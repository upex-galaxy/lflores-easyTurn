"use client";
import { motion } from "framer-motion";

export const AnimatedGradientBackground = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen w-full bg-gray-900 overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(120deg, #0f172a 0%, #1e293b 100%)",
        }}
        animate={{
          background: [
            "linear-gradient(120deg, #0f172a 0%, #1e293b 100%)",
            "linear-gradient(120deg, #1e293b 0%, #334155 100%)",
            "linear-gradient(120deg, #334155 0%, #0f172a 100%)",
            "linear-gradient(120deg, #0f172a 0%, #1e293b 100%)",
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="absolute inset-0 z-10">
        {children}
      </div>
    </div>
  );
};
