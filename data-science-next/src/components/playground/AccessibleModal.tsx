"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                               */
/* ------------------------------------------------------------------ */

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                             */
/* ------------------------------------------------------------------ */

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* ------------------------------------------------------------------ */
/*  Modal panel                                                         */
/* ------------------------------------------------------------------ */

function Modal({ isOpen, onClose, onConfirm }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = "modal-title";
  const descId = "modal-desc";

  /* Auto-focus Cancel when modal opens */
  useEffect(() => {
    if (isOpen) {
      // Defer so the element is fully painted and visible
      const id = requestAnimationFrame(() => {
        cancelRef.current?.focus();
      });
      return () => cancelAnimationFrame(id);
    }
  }, [isOpen]);

  /* ESC key closes the modal */
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  /* Focus trap — Tab / Shift+Tab cycles only within the modal */
  const handleTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;

    const dialog = overlayRef.current?.querySelector('[role="dialog"]');
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE)
    ).filter((el) => !el.closest("[hidden]"));

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  /* Click-outside closes modal */
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    /* Overlay */
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      onKeyDown={handleTabKey}
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-slate-950/80 backdrop-blur-sm
                 animate-in fade-in duration-200"
      aria-hidden="false"
    >
      {/* Dialog panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative w-full max-w-md
                   rounded-2xl border border-slate-700/60
                   bg-slate-900
                   shadow-[0_0_40px_-8px_rgba(6,182,212,0.35),0_20px_60px_-20px_rgba(0,0,0,0.8)]
                   animate-in zoom-in-95 fade-in duration-200"
      >
        {/* Cyan top-border accent */}
        <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-800">
          <h2
            id={titleId}
            className="text-lg font-bold tracking-tight text-white"
          >
            Accessible Modal Dialog
          </h2>

          {/* Close × button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg
                       text-slate-400 hover:text-white
                       bg-slate-800/60 hover:bg-slate-700/80
                       border border-slate-700/60 hover:border-slate-600
                       transition-all duration-150
                       focus-visible:outline-none focus-visible:ring-2
                       focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                       focus-visible:ring-offset-slate-900"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <p
            id={descId}
            className="text-sm leading-relaxed text-slate-400"
          >
            This modal demonstrates proper keyboard accessibility including
            focus trapping, Escape key support, and focus restoration.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 pb-6 pt-2">
          {/* Cancel — receives initial focus */}
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium
                       text-slate-300 hover:text-white
                       bg-slate-800 hover:bg-slate-700
                       border border-slate-700 hover:border-slate-500
                       transition-all duration-150
                       focus-visible:outline-none focus-visible:ring-2
                       focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                       focus-visible:ring-offset-slate-900"
          >
            Cancel
          </button>

          {/* Confirm */}
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg text-sm font-semibold
                       text-slate-950 bg-cyan-400 hover:bg-cyan-300
                       shadow-[0_0_18px_-4px_rgba(6,182,212,0.6)]
                       hover:shadow-[0_0_26px_-4px_rgba(6,182,212,0.85)]
                       transition-all duration-150
                       focus-visible:outline-none focus-visible:ring-2
                       focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                       focus-visible:ring-offset-slate-900"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Public component — trigger + modal                                  */
/* ------------------------------------------------------------------ */

export default function AccessibleModal() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* Restore focus to the trigger when modal closes */
  const handleClose = () => {
    setIsOpen(false);
    // Defer so state has settled before focusing
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const handleConfirm = () => {
    handleClose();
  };

  return (
    <>
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                   text-sm font-semibold text-slate-950
                   bg-gradient-to-r from-cyan-400 to-indigo-400
                   hover:from-cyan-300 hover:to-indigo-300
                   shadow-[0_0_24px_-6px_rgba(6,182,212,0.5)]
                   hover:shadow-[0_0_32px_-4px_rgba(6,182,212,0.75)]
                   transition-all duration-200
                   focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                   focus-visible:ring-offset-slate-950"
      >
        {/* Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="12" x2="15" y2="12" />
          <line x1="9" y1="15" x2="12" y2="15" />
        </svg>
        Open Accessible Modal
      </button>

      <Modal isOpen={isOpen} onClose={handleClose} onConfirm={handleConfirm} />
    </>
  );
}
