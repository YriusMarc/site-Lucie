import { useState } from 'react'

const Projects = () => {
  const [activeTab, setActiveTab] = useState('community')

  return (
    <div className="min-h-screen py-20">
      <div className="container-max section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Mes <span className="gradient-text">Projets</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez mes réalisations en community management et création vidéo. 
            Chaque projet est une nouvelle opportunité de créer du contenu engageant.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab('community')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'community'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Community Management
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === 'videos'
                  ? 'bg-white text-secondary shadow-sm'
                  : 'text-gray-600 hover:text-secondary'
              }`}
            >
              Créations Vidéo
            </button>
          </div>
        </div>

        {/* Community Management Section */}
        {activeTab === 'community' && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Community Management
              </h2>
              <p className="text-lg text-gray-600">
                Gestion et animation de communautés sur les réseaux sociaux
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Account 1 */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">@compte_client_1</h3>
                      <p className="text-gray-600">Compte Instagram</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Animation quotidienne, création de contenu engageant et gestion 
                    de la communauté pour ce compte dans le secteur [secteur].
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-primary">+150%</div>
                      <div className="text-sm text-gray-600">Engagement</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-primary">+300</div>
                      <div className="text-sm text-gray-600">Followers</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-primary">50K</div>
                      <div className="text-sm text-gray-600">Vues/mois</div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 1</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 2</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 3</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 4</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account 2 */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">@compte_client_2</h3>
                      <p className="text-gray-600">Compte Instagram</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Stratégie de contenu personnalisée et animation de communauté 
                    pour ce compte dans le secteur [secteur].
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-secondary">+200%</div>
                      <div className="text-sm text-gray-600">Engagement</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-secondary">+500</div>
                      <div className="text-sm text-gray-600">Followers</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-secondary">75K</div>
                      <div className="text-sm text-gray-600">Vues/mois</div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 1</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 2</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 3</span>
                    </div>
                    <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post 4</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Videos Section */}
        {activeTab === 'videos' && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Créations Vidéo
              </h2>
              <p className="text-lg text-gray-600">
                Productions vidéo pour les réseaux sociaux
              </p>
            </div>

            {/* Vertical Videos */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Productions Verticales
              </h3>
              
              {/* Canva Integration */}
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 mb-8">
                <div className="text-center">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">
                    Galerie Vidéo - Format Vertical
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Découvrez mes créations vidéo au format vertical optimisées pour Instagram, TikTok et YouTube Shorts
                  </p>
                  
                  {/* Canva Embed Placeholder */}
                  <div className="bg-white rounded-xl p-8 shadow-sm">
                    <div className="aspect-[9/16] max-w-sm mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <p className="text-gray-600 font-medium mb-2">Intégration Canva</p>
                        <p className="text-sm text-gray-500">4 vidéos verticales</p>
                        <a 
                          href="https://www.canva.com/design/DAG2P93uGkk/npyxZQ5APuftV1ZXpas8ug/view?utm_content=DAG2P93uGkk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9655603ec0"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                          Voir sur Canva
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Grid Placeholder */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((video) => (
                  <div key={video} className="aspect-[9/16] bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4V7a2 2 0 012-2h6a2 2 0 012 2v3M7 7h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2z" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-600">Vidéo {video}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Horizontal Videos */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Format Horizontal - Showreel
              </h3>
              
              <div className="max-w-4xl mx-auto">
                <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Showreel</h4>
                    <p className="text-gray-600 mb-4">Compilation de mes meilleures créations</p>
                    <button className="bg-secondary text-black px-6 py-2 rounded-lg hover:bg-secondary/90 transition-colors">
                      Lire la vidéo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Projects
