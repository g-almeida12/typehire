"use client";

import { ChevronDownIcon } from "@/components/icons";
import { useState } from "react";
import Markdown from "react-markdown";

interface ExpandableTextProps {
  children: string;
}

export function ExpandableText({ children }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <div className="w-full">
      <div
        className={`space-y-4 leading-relaxed overflow-hidden ${isExpanded ? "h-fit" : "mask-b-from-10% mask-b-to-100% max-h-40"}`}
      >
        <Markdown>{children}</Markdown>
      </div>
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-300 hover:text-accent-400 cursor-pointer"
      >
        <span>{isExpanded ? "Mostrar menos" : "Mostrar mais"}</span>
        <ChevronDownIcon
          className={`size-4 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
