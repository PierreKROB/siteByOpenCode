import ArticleCard from "@/components/features/ArticleCard"
import { getPublishedArticles } from "@/lib/articles"

export default async function BlogPage() {
  const articles = await getPublishedArticles()

  const allTags = [...new Set(articles.flatMap((a) => a.tags))]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-anthracite mb-3">Blog</h1>
      <p className="text-gray-500 mb-8">
        Conseils nutrition, bien-être et actualités santé
      </p>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {allTags.map((tag) => (
            <span
              key={tag}
              className="text-sm bg-sage-50 text-sage-600 px-3 py-1.5 rounded-full border border-sage-100"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {articles.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">Aucun article publié pour le moment.</p>
          <p className="text-sm mt-2">Revenez bientôt !</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
