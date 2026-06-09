import { NextResponse } from "next/server"
import { createArticle } from "@/lib/articles"
import { isAuthenticated } from "@/lib/auth"
import { z } from "zod"

const schema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  content: z.string().min(1, "Le contenu est requis"),
  excerpt: z.string().default(""),
  tags: z.array(z.string()).default([]),
  cover_url: z.string().default(""),
  status: z.enum(["draft", "published"]).default("draft"),
})

export async function POST(request: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const body = await request.json()
  const parsed = schema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données invalides", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const article = await createArticle(parsed.data)
  return NextResponse.json(article, { status: 201 })
}
