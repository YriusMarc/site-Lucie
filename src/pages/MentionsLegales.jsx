const MentionsLegales = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container-max section-padding max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Mentions Légales
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Éditeur du site
              </h2>
              <p>
                Le présent site web est édité par :<br/>
                <strong>Lucie Thiebault</strong><br/>
                Micro-entrepreneur<br/>
                SIRET : [Numéro SIRET]<br/>
                Adresse : [Adresse complète]<br/>
                Téléphone : +33 1 23 45 67 89<br/>
                Email : lucie.thiebault@email.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Directeur de la publication
              </h2>
              <p>
                Le directeur de la publication est Lucie Thiebault.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Hébergement
              </h2>
              <p>
                Le site est hébergé par :<br/>
                [Nom de l'hébergeur]<br/>
                Adresse : [Adresse de l'hébergeur]<br/>
                Téléphone : [Téléphone de l'hébergeur]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Propriété intellectuelle
              </h2>
              <p>
                L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. 
                Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p>
                La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Collecte et traitement des données personnelles
              </h2>
              <p>
                Conformément à la loi "Informatique et Libertés" du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD), 
                vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant.
              </p>
              <p>
                Pour exercer ce droit, contactez-nous à l'adresse : lucie.thiebault@email.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Cookies
              </h2>
              <p>
                Ce site utilise des cookies techniques nécessaires au bon fonctionnement du site. 
                Aucun cookie de tracking ou de publicité n'est utilisé.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Responsabilité
              </h2>
              <p>
                Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à différentes périodes de l'année, 
                mais peut toutefois contenir des inexactitudes ou des omissions.
              </p>
              <p>
                Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email, 
                à l'adresse lucie.thiebault@email.com, en décrivant le problème de la manière la plus précise possible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Droit applicable et juridiction compétente
              </h2>
              <p>
                Tout litige en relation avec l'utilisation du site www.luciethiebault.com est soumis au droit français. 
                Il est fait attribution exclusive de juridiction aux tribunaux compétents de [Ville].
              </p>
            </section>

            <div className="border-t border-gray-200 pt-8 mt-12">
              <p className="text-sm text-gray-500">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MentionsLegales
