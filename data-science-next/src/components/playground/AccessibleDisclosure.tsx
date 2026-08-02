"use client";

import { useState } from "react";

interface AccessibleDisclosureProps {
  heading: string;
  content: string;
}

export default function AccessibleDisclosure({
  heading,
  content,
}: AccessibleDisclosureProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const contentId = "disclosure-content";

  return (
    <div
      style={{
        background: "rgba(8, 12, 20, 0.7)",
        border: "1px solid rgba(6, 182, 212, 0.25)",
        borderRadius: "1rem",
        padding: "1.5rem",
        boxShadow: isExpanded
          ? "0 0 28px -4px rgba(6, 182, 212, 0.2)"
          : "0 4px 20px -4px rgba(0, 0, 0, 0.4)",
        transition: "box-shadow 0.3s ease",
        maxWidth: "640px",
      }}
    >
      {/* Toggle Button */}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((prev) => !prev)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          background: "transparent",
          border: "none",
          padding: "0.25rem 0",
          cursor: "pointer",
          borderRadius: "0.5rem",
          textAlign: "left",
          // Focus styles applied via inline style + :focus-visible via a class
        }}
        className="disclosure-trigger"
      >
        <span
          style={{
            fontSize: "1rem",
            fontWeight: 600,
            color: "#f8fafc",
            letterSpacing: "-0.01em",
            lineHeight: 1.4,
          }}
        >
          {heading}
        </span>

        {/* Chevron icon — rotates when expanded */}
        <span
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            width: "1.75rem",
            height: "1.75rem",
            borderRadius: "0.375rem",
            background: "rgba(6, 182, 212, 0.12)",
            border: "1px solid rgba(6, 182, 212, 0.25)",
            color: "#06b6d4",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), background 0.2s ease",
          }}
        >
          {/* Inline SVG chevron — no external icon dep needed */}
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
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {/* Controlled disclosure content */}
      <div
        id={contentId}
        hidden={!isExpanded}
        style={{
          marginTop: isExpanded ? "1rem" : "0",
          paddingTop: isExpanded ? "1rem" : "0",
          borderTop: isExpanded ? "1px solid rgba(51, 65, 85, 0.6)" : "none",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.9375rem",
            lineHeight: 1.75,
            color: "#94a3b8",
          }}
        >
          {content}
        </p>
      </div>

      {/* Scoped focus-visible styles — avoids adding to globals.css */}
      <style>{`
        .disclosure-trigger:focus-visible {
          outline: 2px solid #06b6d4;
          outline-offset: 4px;
          box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.18);
        }
      `}</style>
    </div>
  );
}
