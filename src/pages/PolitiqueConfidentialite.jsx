const PolitiqueConfidentialite = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container-max section-padding max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Politique de Confidentialité
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Introduction
              </h2>
              <p>
                Lucie Thiebault s'engage à protéger la vie privée de ses utilisateurs et clients. 
                Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons 
                vos informations personnelles conformément au Règlement Général sur la Protection des Données (RGPD).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Données collectées
              </h2>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                2.1 Données collectées automatiquement
              </h3>
              <p>
                Lors de votre visite sur le site, nous collectons automatiquement certaines informations :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Adresse IP</li>
                <li>Type de navigateur et version</li>
                <li>Système d'exploitation</li>
                <li>Pages visitées et durée de visite</li>
                <li>Date et heure de la visite</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">
                2.2 Données fournies volontairement
              </h3>
              <p>
                Nous collectons les données que vous nous fournissez volontairement :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone</li>
                <li>Messages et communications</li>
                <li>Informations de facturation (pour les clients)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Utilisation des données
              </h2>
              <p>
                Vos données personnelles sont utilisées pour :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Répondre à vos demandes de contact</li>
                <li>Fournir les services demandés</li>
                <li>Améliorer le fonctionnement du site</li>
                <li>Respecter nos obligations légales</li>
                <li>Gérer la relation client</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Base légale du traitement
              </h2>
              <p>
                Le traitement de vos données personnelles est basé sur :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Votre consentement</strong> : pour l'envoi de communications marketing</li>
                <li><strong>L'exécution du contrat</strong> : pour la fourniture des services</li>
                <li><strong>L'intérêt légitime</strong> : pour l'amélioration du site et des services</li>
                <li><strong>L'obligation légale</strong> : pour respecter la réglementation applicable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Partage des données
              </h2>
              <p>
                Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers, 
                sauf dans les cas suivants :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Avec votre consentement explicite</li>
                <li>Pour respecter une obligation légale</li>
                <li>Avec nos prestataires de services (sous contrat de confidentialité)</li>
                <li>En cas de fusion, acquisition ou vente d'actifs</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Sécurité des données
              </h2>
              <p>
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger 
                vos données personnelles contre :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>L'accès non autorisé</li>
                <li>La divulgation accidentelle</li>
                <li>La modification non autorisée</li>
                <li>La destruction ou la perte</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Durée de conservation
              </h2>
              <p>
                Nous conservons vos données personnelles pendant la durée nécessaire aux finalités pour lesquelles 
                elles ont été collectées :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Données de contact</strong> : 3 ans après le dernier contact</li>
                <li><strong>Données clients</strong> : 5 ans après la fin du contrat (obligation légale)</li>
                <li><strong>Données de navigation</strong> : 13 mois maximum</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Vos droits
              </h2>
              <p>
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Droit d'accès</strong> : obtenir une copie de vos données</li>
                <li><strong>Droit de rectification</strong> : corriger des données inexactes</li>
                <li><strong>Droit à l'effacement</strong> : supprimer vos données</li>
                <li><strong>Droit à la limitation</strong> : limiter le traitement</li>
                <li><strong>Droit à la portabilité</strong> : récupérer vos données</li>
                <li><strong>Droit d'opposition</strong> : vous opposer au traitement</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, contactez-nous à : lucie.thiebault@email.com
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Cookies
              </h2>
              <p>
                Notre site utilise uniquement des cookies techniques nécessaires au bon fonctionnement du site. 
                Aucun cookie de tracking, publicitaire ou de réseaux sociaux n'est utilisé.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Contact
              </h2>
              <p>
                Pour toute question concernant cette politique de confidentialité ou le traitement de vos données personnelles, 
                vous pouvez nous contacter :
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <p>
                  <strong>Email :</strong> lucie.thiebault@email.com<br/>
                  <strong>Téléphone :</strong> +33 1 23 45 67 89<br/>
                  <strong>Adresse :</strong> [Adresse complète]
                </p>
              </div>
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

export default PolitiqueConfidentialite
