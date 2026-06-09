import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Marie Dubois — Diététicienne Nutritionniste",
  description:
    "Consultations personnalisées en diététique à Paris. Réservez votre séance en ligne.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
