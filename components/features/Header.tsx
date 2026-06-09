"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-serif text-xl font-bold text-sage">
            Marie Dubois
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-anthracite hover:text-sage transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/#prestations"
              className="text-sm font-medium text-anthracite hover:text-sage transition-colors"
            >
              Prestations
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-anthracite hover:text-sage transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-anthracite hover:text-sage transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/#reserver"
              className="bg-sage text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-sage-600 transition-colors"
            >
              Prendre rendez-vous
            </Link>
          </nav>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6 text-anthracite"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-3 py-2 text-sm text-anthracite hover:text-sage"
              onClick={() => setMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/#prestations"
              className="block px-3 py-2 text-sm text-anthracite hover:text-sage"
              onClick={() => setMenuOpen(false)}
            >
              Prestations
            </Link>
            <Link
              href="/blog"
              className="block px-3 py-2 text-sm text-anthracite hover:text-sage"
              onClick={() => setMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/#contact"
              className="block px-3 py-2 text-sm text-anthracite hover:text-sage"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
