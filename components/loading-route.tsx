"use client";

import { motion } from "framer-motion";

export function LoadingRoute({ label = "正在生成你的旅行路线" }: { label?: string }) {
  return (
    <div className="soft-border rounded-lg bg-rice p-6">
      <div className="mb-4 flex items-center justify-between text-sm text-soot/68">
        <span>{label}</span>
        <span>请稍候</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-porcelain">
        <motion.div
          className="h-full rounded-full bg-bamboo"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
