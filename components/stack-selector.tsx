"use client"

import { STACKS, type Stack } from "@/lib/devpulse-data"

export function StackSelector({
  active,
  onChange,
}: {
  active: Stack
  onChange: (stack: Stack) => void
}) {
  return (
    <div
      role="tablist"
      aria-label="Select stack"
      className="inline-flex items-center gap-1 rounded-lg border border-gray-800 bg-gray-900/40 p-1"
    >
      {STACKS.map((stack) => {
        const isActive = stack === active
        return (
          <button
            key={stack}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(stack)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-100 text-gray-950"
                : "text-gray-400 hover:bg-gray-800 hover:text-gray-100"
            }`}
          >
            {stack}
          </button>
        )
      })}
    </div>
  )
}