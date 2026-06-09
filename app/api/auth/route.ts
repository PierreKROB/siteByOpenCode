import { NextResponse } from "next/server"
import {
  validateCredentials,
  createSession,
  isAuthenticated,
  destroySession,
} from "@/lib/auth"

export async function GET() {
  const authed = isAuthenticated()
  if (authed) return NextResponse.json({ ok: true })
  return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
}

export async function POST(request: Request) {
  const { email, password } = await request.json()

  if (!validateCredentials(email, password)) {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect" },
      { status: 401 }
    )
  }

  await createSession()
  return NextResponse.json({ ok: true })
}

export async function DELETE() {
  await destroySession()
  return NextResponse.json({ ok: true })
}
