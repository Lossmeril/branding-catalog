"use client";

import { useState } from "react";

export function ColorSwatch({
  name,
  token,
  value,
}: {
  name: string;
  token: string;
  value: string;
}) {
  const [copied, setCopied] = useState<"hex" | "token" | null>(null);

  async function copy(text: string, kind: "hex" | "token") {
    await navigator.clipboard.writeText(text);
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 900);
  }

  return (
    <div className="not-prose rounded-2xl border border-neutral-200 p-4">
      <div
        className="h-16 w-full rounded-xl border border-neutral-200"
        style={{ background: value }}
        aria-label={name}
      />
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-sm text-neutral-600">{value}</div>
          <div className="text-sm text-neutral-500">{token}</div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            className="rounded-lg border border-neutral-200 px-3 py-1 text-sm hover:bg-neutral-50"
            onClick={() => copy(value, "hex")}
          >
            {copied === "hex" ? "Copied" : "Copy HEX"}
          </button>
          <button
            className="rounded-lg border border-neutral-200 px-3 py-1 text-sm hover:bg-neutral-50"
            onClick={() => copy(token, "token")}
          >
            {copied === "token" ? "Copied" : "Copy token"}
          </button>
        </div>
      </div>
    </div>
  );
}
