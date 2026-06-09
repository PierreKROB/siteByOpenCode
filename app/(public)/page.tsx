import Link from "next/link"
import ArticleCard from "@/components/features/ArticleCard"
import { getPublishedArticles } from "@/lib/articles"

export default async function HomePage() {
  const articles = await getPublishedArticles()
  const latestArticles = articles.slice(0, 3)

  return (
    <>
      <section className="bg-gradient-to-b from-sage-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="font-serif text-4xl md:text-5xl text-anthracite leading-tight mb-6">
                Mangez mieux,
                <br />
                <span className="text-sage">vivez mieux</span>
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Je vous accompagne vers une alimentation équilibrée et adaptée
                à vos besoins, avec bienveillance et expertise.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/#reserver"
                  className="bg-sage text-white px-8 py-3 rounded-lg font-medium hover:bg-sage-600 transition-colors"
                >
                  Prendre rendez-vous
                </Link>
                <Link
                  href="/#prestations"
                  className="border-2 border-sage text-sage px-8 py-3 rounded-lg font-medium hover:bg-sage-50 transition-colors"
                >
                  Découvrir mes prestations
                </Link>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-sage-100 flex items-center justify-center">
                <span className="text-sage-400 font-serif text-2xl">Photo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sage text-2xl font-serif">E</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                Expertise
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Diplômée d&apos;État, je m&apos;appuie sur les dernières
                recommandations scientifiques.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sage text-2xl font-serif">A</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                Approche
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Pas de régime restrictif, mais un accompagnement personnalisé et
                progressif.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-sage text-2xl font-serif">B</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                Bienveillance
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Un espace d&apos;écoute sans jugement pour vous sentir à
                l&apos;aise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="prestations" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-center text-anthracite mb-12">
            Mes prestations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Première consultation",
                price: "70 €",
                duration: "1h",
                desc: "Bilan complet de votre alimentation et objectifs personnalisés.",
              },
              {
                name: "Consultation de suivi",
                price: "50 €",
                duration: "45 min",
                desc: "Suivi de vos progrès et ajustement du plan alimentaire.",
              },
              {
                name: "Forfait 3 séances",
                price: "160 €",
                duration: "3 × 45 min",
                desc: "Accompagnement trimestriel pour des résultats durables.",
              },
            ].map((prestation) => (
              <div
                key={prestation.name}
                className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <h3 className="font-serif text-xl font-semibold mb-2">
                  {prestation.name}
                </h3>
                <p className="text-3xl font-bold text-sage mb-2">
                  {prestation.price}
                </p>
                <p className="text-sm text-gray-400 mb-4">{prestation.duration}</p>
                <p className="text-gray-500 text-sm">{prestation.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {latestArticles.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-serif text-3xl text-anthracite">
                Derniers articles
              </h2>
              <Link
                href="/blog"
                className="text-sage font-medium hover:text-sage-600 transition-colors"
              >
                Voir tout →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="reserver" className="py-16 bg-sage">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl text-white mb-4">
            Prêt(e) à prendre soin de vous ?
          </h2>
          <p className="text-sage-100 mb-8">
            Réservez dès maintenant votre première consultation en ligne.
          </p>
          <Link
            href="/#contact"
            className="inline-block bg-white text-sage px-8 py-3 rounded-lg font-medium hover:bg-sage-50 transition-colors"
          >
            Réserver ma consultation
          </Link>
        </div>
      </section>

      <section id="contact" className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-center text-anthracite mb-10">
            Contact
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sage text-lg">📍</span>
              <span className="text-gray-600">12 Rue de la Santé, 75014 Paris</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sage text-lg">📞</span>
              <span className="text-gray-600">01 23 45 67 89</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sage text-lg">✉️</span>
              <span className="text-gray-600">contact@marie-dubois.fr</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sage text-lg">🕐</span>
              <span className="text-gray-600">
                Lun–Ven : 9h–12h / 14h–18h
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
