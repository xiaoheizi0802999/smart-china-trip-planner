"use client";

import { AnimatePresence, motion } from "framer-motion";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmText = "确认",
  cancelText = "取消",
  onConfirm,
  onCancel
}: {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/50 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-md rounded-lg bg-rice p-7 shadow-soft"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
          >
            <h3 className="font-serif text-2xl font-semibold text-ink">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-soot/70">{description}</p>
            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={onCancel}
                className="focus-ring rounded-full border border-soot/15 px-5 py-2 text-sm text-soot transition hover:bg-porcelain"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                className="focus-ring rounded-full bg-ink px-5 py-2 text-sm text-rice transition hover:-translate-y-0.5 hover:bg-moss"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
