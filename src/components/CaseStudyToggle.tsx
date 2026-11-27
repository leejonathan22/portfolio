"use client";

import { useState } from "react";

export default function CaseStudyToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="mb-2 text-left text-[13px] text-faint underline hover:text-muted"
      >
        {open ? "Close" : "Read more"}
      </button>
      {open && <div>{children}</div>}
    </>
  );
}
