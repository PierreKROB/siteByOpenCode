import Link from "next/link"
import { Article } from "@/lib/types"
import { formatDate } from "@/lib/utils"

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/blog/${article.slug}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 h-full">
        <div className="h-48 bg-sage-100 flex items-center justify-center">
          {article.cover_url ? (
            <img
              src={article.cover_url}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sage-400 font-serif text-lg">Article</span>
          )}
        </div>
        <div className="p-5">
          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-sage-50 text-sage-600 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-serif text-lg font-semibold text-anthracite mb-2">
            {article.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-3">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{article.author}</span>
            {article.published_at && <span>{formatDate(article.published_at)}</span>}
          </div>
        </div>
      </div>
    </Link>
  )
}
