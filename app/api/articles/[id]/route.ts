import { NextResponse } from "next/server"
import { getArticleBySlug } from "@/lib/articles"

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const article = getArticleBySlug(params.id)
  if (!article) {
    return NextResponse.json(
      { error: "Article introuvable" },
      { status: 404 }
    )
  }
  return NextResponse.json(article)
}
