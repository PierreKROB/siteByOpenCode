import { NextResponse } from "next/server"
import { getArticleById, updateArticle, deleteArticle } from "@/lib/articles"
import { isAuthenticated } from "@/lib/auth"
import { z } from "zod"

const schema = z.object({
  title: z.string().min(1).optional(),
  content: z.string().min(1).optional(),
  excerpt: z.string().optional(),
  tags: z.array(z.string()).optional(),
  cover_url: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
})

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const article = await getArticleById(params.id)
  if (!article) {
    return NextResponse.json(
      { error: "Article introuvable" },
      { status: 404 }
    )
  }
  return NextResponse.json(article)
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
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

  const article = await updateArticle(params.id, parsed.data)
  if (!article) {
    return NextResponse.json(
      { error: "Article introuvable" },
      { status: 404 }
    )
  }
  return NextResponse.json(article)
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
  }

  const deleted = await deleteArticle(params.id)
  if (!deleted) {
    return NextResponse.json(
      { error: "Article introuvable" },
      { status: 404 }
    )
  }
  return NextResponse.json({ ok: true })
}
