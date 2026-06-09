import { getPublishedArticles } from "@/lib/articles"

export default async function AdminDashboard() {
  const articles = await getPublishedArticles()

  return (
    <div>
      <h1 className="font-serif text-2xl text-anthracite mb-6">
        Tableau de bord
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-400 mb-1">Articles publiés</p>
          <p className="text-3xl font-bold text-sage">{articles.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-400 mb-1">Consultations (mois)</p>
          <p className="text-3xl font-bold text-sage">0</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-400 mb-1">Revenus (mois)</p>
          <p className="text-3xl font-bold text-sage">0 €</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-serif text-lg text-anthracite mb-4">
          Derniers articles
        </h2>
        {articles.length === 0 ? (
          <p className="text-gray-400 text-sm">Aucun article publié.</p>
        ) : (
          <div className="space-y-3">
            {articles.slice(0, 5).map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
              >
                <span className="text-sm text-anthracite">{article.title}</span>
                <span className="text-xs text-gray-400">
                  {new Date(article.published_at!).toLocaleDateString("fr-FR")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
