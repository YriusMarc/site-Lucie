const CGV = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container-max section-padding max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Conditions Générales de Vente
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Objet et champ d'application
              </h2>
              <p>
                Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Le prestataire :</strong> Lucie Thiebault, micro-entrepreneur</li>
                <li><strong>Le client :</strong> Toute personne physique ou morale souhaitant bénéficier des services</li>
              </ul>
              <p>
                Les services proposés incluent :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Community Management</li>
                <li>Création de contenu vidéo</li>
                <li>Stratégie de communication digitale</li>
                <li>Conseil en marketing digital</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Commandes et acceptation
              </h2>
              <p>
                Toute commande implique l'acceptation sans réserve des présentes CGV. 
                Les conditions particulières éventuellement convenues entre les parties prévalent sur les présentes CGV.
              </p>
              <p>
                La commande est confirmée par l'envoi d'un devis détaillé et d'un contrat de prestation signé par les deux parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Tarifs et modalités de paiement
              </h2>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                3.1 Tarifs
              </h3>
              <p>
                Les tarifs sont indiqués en euros, toutes taxes comprises (TTC). 
                Ils sont fermes et non révisables pendant leur période de validité.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">
                3.2 Modalités de paiement
              </h3>
              <p>
                Les modalités de paiement sont définies dans le contrat de prestation. 
                En règle générale :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Paiement à 30 jours net pour les entreprises</li>
                <li>Paiement immédiat possible par virement bancaire</li>
                <li>Paiement fractionné possible selon accord</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">
                3.3 Retard de paiement
              </h3>
              <p>
                En cas de retard de paiement, des pénalités de 3 fois le taux d'intérêt légal seront appliquées. 
                Une indemnité forfaitaire pour frais de recouvrement de 40 euros sera due.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Exécution des prestations
              </h2>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                4.1 Délais
              </h3>
              <p>
                Les délais d'exécution sont indiqués dans le contrat de prestation. 
                Ils sont donnés à titre indicatif et peuvent être modifiés en cas de force majeure.
              </p>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">
                4.2 Obligations du client
              </h3>
              <p>
                Le client s'engage à :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fournir tous les éléments nécessaires à la réalisation de la prestation</li>
                <li>Respecter les délais convenus pour la validation</li>
                <li>Effectuer les paiements selon les modalités convenues</li>
                <li>Informer le prestataire de tout changement affectant le projet</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">
                4.3 Obligations du prestataire
              </h3>
              <p>
                Le prestataire s'engage à :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Réaliser les prestations avec diligence et professionnalisme</li>
                <li>Respecter les délais convenus</li>
                <li>Maintenir la confidentialité des informations communiquées</li>
                <li>Fournir des comptes-rendus réguliers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Propriété intellectuelle
              </h2>
              <p>
                Les créations réalisées dans le cadre des prestations sont cédées au client après paiement intégral. 
                Le prestataire conserve le droit d'utiliser ces créations à des fins de promotion de son activité.
              </p>
              <p>
                Le client garantit que les éléments fournis ne portent pas atteinte aux droits de tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Confidentialité
              </h2>
              <p>
                Le prestataire s'engage à maintenir la confidentialité de toutes les informations 
                communiquées par le client dans le cadre de la prestation.
              </p>
              <p>
                Cette obligation de confidentialité perdure après la fin de la relation contractuelle.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Résiliation
              </h2>
              <p>
                Le contrat peut être résilié :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>D'un commun accord entre les parties</li>
                <li>En cas de non-respect des obligations contractuelles</li>
                <li>Avec un préavis de 30 jours pour les contrats de longue durée</li>
              </ul>
              <p>
                En cas de résiliation à l'initiative du client, les prestations déjà réalisées restent dues.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Responsabilité
              </h2>
              <p>
                La responsabilité du prestataire est limitée au montant des honoraires perçus pour la prestation concernée.
              </p>
              <p>
                Le prestataire ne saurait être tenu responsable des dommages indirects ou de la perte de chiffre d'affaires.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Force majeure
              </h2>
              <p>
                Les parties ne pourront être tenues pour responsables si la non-exécution ou le retard dans l'exécution 
                de l'une quelconque des obligations décrites dans les présentes conditions générales décrit d'un cas de force majeure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Droit applicable et juridiction
              </h2>
              <p>
                Les présentes CGV sont soumises à la loi française. 
                En cas de litige, les tribunaux français seront seuls compétents.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                11. Contact
              </h2>
              <p>
                Pour toute question concernant ces conditions générales de vente :
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <p>
                  <strong>Lucie Thiebault</strong><br/>
                  Email : lucie.thiebault@email.com<br/>
                  Téléphone : +33 1 23 45 67 89<br/>
                  Adresse : [Adresse complète]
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

export default CGV
