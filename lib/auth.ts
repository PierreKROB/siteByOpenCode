import { cookies } from "next/headers"

const ADMIN_EMAIL = "admin@dieteticien.fr"
const ADMIN_PASSWORD = "admin123"

export function validateCredentials(email: string, password: string): boolean {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD
}

export async function createSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set("admin_session", "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  })
}

export function isAuthenticated(): boolean {
  const cookieStore = cookies()
  return cookieStore.has("admin_session")
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete("admin_session")
}
