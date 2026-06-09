export default function Footer() {
  return (
    <footer className="bg-anthracite text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-lg font-semibold mb-3">
              Marie Dubois
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Diététicienne nutritionniste diplômée, je vous accompagne vers
              une alimentation équilibrée et adaptée à vos besoins.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-3">
              Coordonnées
            </h3>
            <p className="text-gray-300 text-sm">
              12 Rue de la Santé
              <br />
              75014 Paris
              <br />
              Tél : 01 23 45 67 89
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-3">Liens</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-sage transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-sage transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/mentions-legales"
                  className="hover:text-sage transition-colors"
                >
                  Mentions légales
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Marie Dubois — Diététicienne
          Nutritionniste
        </div>
      </div>
    </footer>
  )
}
