"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [authenticated, setAuthenticated] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (pathname === "/admin/login") {
      setChecking(false)
      return
    }
    fetch("/api/auth")
      .then((res) => {
        if (res.ok) {
          setAuthenticated(true)
        } else {
          router.push("/admin/login")
        }
      })
      .catch(() => router.push("/admin/login"))
      .finally(() => setChecking(false))
  }, [pathname, router])

  if (pathname === "/admin/login") {
    return <>{children}</>
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Chargement...
      </div>
    )
  }

  if (!authenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-anthracite text-white flex flex-col shrink-0">
        <div className="p-6">
          <h2 className="font-serif text-lg font-semibold">Admin</h2>
          <p className="text-gray-400 text-xs mt-1">Marie Dubois</p>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {[
            { href: "/admin", label: "Tableau de bord" },
            { href: "/admin/articles", label: "Articles" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "bg-white/10 text-white"
                  : "text-gray-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={async () => {
              await fetch("/api/auth", { method: "DELETE" })
              router.push("/admin/login")
            }}
            className="block w-full text-left px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-white/5 transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
