import Link from "next/link"
import { notFound } from "next/navigation"
import { getArticleBySlug, getPublishedArticles } from "@/lib/articles"
import { formatDate } from "@/lib/utils"

export async function generateStaticParams() {
  const articles = await getPublishedArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

export default async function ArticlePage({
  params,
}: {
  params: { slug: string }
}) {
  const article = await getArticleBySlug(params.slug)

  if (!article) {
    notFound()
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center text-sage hover:text-sage-600 transition-colors mb-8"
      >
        ← Retour au blog
      </Link>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-sage-50 text-sage-600 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-anthracite leading-tight mb-4">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          {article.published_at && <span>{formatDate(article.published_at)}</span>}
          <span>Par {article.author}</span>
        </div>
      </div>

      {article.cover_url && (
        <div className="mb-8 rounded-xl overflow-hidden">
          <img
            src={article.cover_url}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-sage max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <div className="border-t border-gray-100 mt-12 pt-8">
        <div className="bg-sage-50 rounded-xl p-6">
          <p className="font-serif text-lg font-semibold text-anthracite mb-2">
            À propos de l&apos;auteur
          </p>
          <p className="text-gray-500 text-sm">
            Marie Dubois est diététicienne nutritionniste diplômée, passionnée
            par l&apos;accompagnement de ses patients vers une alimentation
            équilibrée et épanouissante.
          </p>
        </div>
      </div>
    </article>
  )
}
