import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-white py-20">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Bonjour, je suis{' '}
                <span className="gradient-text">Lucie Thiebault</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Community Manager passionnée et créatrice de contenu vidéo. 
                Je transforme vos idées en stratégies digitales impactantes 
                et en contenus visuels captivants.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/projets" className="btn-primary">
                  Découvrir mes projets
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Travaillons ensemble
                </Link>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">LT</span>
                  </div>
                  <p className="text-gray-600">Photo de profil à venir</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              À propos de moi
            </h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="mb-6">
                Passionnée par l'univers digital depuis plusieurs années, je me suis spécialisée 
                dans la gestion de communautés et la création de contenu vidéo. Mon approche 
                créative et stratégique me permet d'accompagner mes clients dans leur développement 
                sur les réseaux sociaux.
              </p>
              <p className="mb-6">
                Que ce soit pour animer une communauté, créer du contenu engageant ou développer 
                une stratégie de communication digitale, je mets mon expertise au service de 
                votre réussite.
              </p>
              <p>
                Mon objectif : faire rayonner votre marque et créer une connexion authentique 
                avec votre audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mes services
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez ce que je peux faire pour vous
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Community Management */}
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              BETs
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Community Management
              </h3>
              <p className="text-gray-600 mb-6">
                Animation et gestion de vos communautés sur les réseaux sociaux. 
                Création de contenu engageant et développement de votre présence digitale.
              </p>
              <Link to="/projets" className="text-primary hover:text-primary/80 font-medium">
                Voir mes réalisations →
              </Link>
            </div>

            {/* Video Creation */}
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Création Vidéo
              </h3>
              <p className="text-gray-600 mb-6">
                Production de contenus vidéo pour les réseaux sociaux. Formats verticaux 
                et horizontaux adaptés à chaque plateforme.
              </p>
              <Link to="/projets" className="text-secondary hover:text-secondary/80 font-medium">
                Découvrir mes vidéos →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container-max section-padding text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à collaborer ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Parlons de votre projet et découvrons ensemble comment je peux 
            vous aider à atteindre vos objectifs.
          </p>
          <Link 
            to="/contact" 
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Contactez-moi
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
