"use client";

import Link from "next/link";
import React, { useState } from "react";

type NavbarProps = {
  variant?: "home" | "blog" | "contact";
};

function Header({ variant = "home" }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const styles = {
    home: {
      bg: "bg-primary",
      text: "text-[#2f4a2f]",
    },
    blog: {
      bg: "bg-[#f7f1ea]",
      text: "text-[#1f2a1f]",
    },
    contact: {
      bg: "bg-[#cfcdd6]",
      text: "text-white",
    },
  };

  const current = styles[variant];

  return (
    <div data-aos="fade-up">
      <header
        className={`${current.bg} w-full flex items-center justify-between px-6 md:px-10 py-6`}
      >
        {/* Logo / Name */}
        <Link href="/" onClick={() => setOpen(false)}>
          <div className="font-poppins text-xl md:text-2xl text-[#2f3e1f]">
            Maya Reynolds
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center font-sans">
          <Link href="/blogs">
            <span className="mx-6 text-gray-700 hover:text-gray-400 cursor-pointer">
              Blog
            </span>
          </Link>
          <Link href="/contacts">
            <span className="mx-6 text-gray-700 hover:text-gray-400 cursor-pointer">
              Contact
            </span>
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </header>

      {/* Mobile Menu */}
      {open && (
        <div className={`${current.bg} md:hidden border-t border-black/10`}>
          <nav className="flex flex-col items-center py-6 font-sans">
            <Link href="/blogs" onClick={() => setOpen(false)}>
              <span className="py-3 text-lg text-gray-700 hover:text-gray-400">
                Blog
              </span>
            </Link>
            <Link href="/contacts" onClick={() => setOpen(false)}>
              <span className="py-3 text-lg text-gray-700 hover:text-gray-400">
                Contact
              </span>
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}

export default Header;
