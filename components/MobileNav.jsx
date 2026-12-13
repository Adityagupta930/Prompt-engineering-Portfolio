"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-menu-button"
        aria-label="Open menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
      </button>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile sections">
          {sections.map((s) => (
            <Link
              key={s.id}
              className="mobile-menu-link"
              href={"#" + s.id}
              onClick={() => setOpen(false)}
            >
              {s.title}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
