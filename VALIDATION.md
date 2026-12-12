# Vérifications de la première version

Date : 12 décembre 2026. Branche : `codex/lifeflow-calendar`.

## Contrôles du code

- TypeScript strict : réussi.
- Lint Expo : réussi.
- Tests automatisés : 18 réussis, couvrant dates, années bissextiles, changements de jour en Europe/Paris, chevauchements, modification sans doublon, validation du stockage, erreurs de lecture/écriture, concurrence avec le chargement initial, semaines, grilles mensuelles, compatibilité des anciennes couleurs et exemples localisés.
- Expo Doctor : 21 contrôles réussis sur 21.
- Export des bundles Web, Android et iOS : réussi.

## Parcours vérifiés dans Chrome

Essais réalisés sur l’export Web local, avec une fenêtre standard et un affichage de 390 × 844 pixels.

- Ouverture du planning vide.
- Refus d’un rendez-vous sans titre.
- Création d’un rendez-vous avec lieu et affichage dans la vue Jour.
- Conservation du rendez-vous après rechargement complet.
- Modification de son titre sans duplication.
- Avertissement de chevauchement lors de la création d’un deuxième rendez-vous aux mêmes horaires.
- Annulation de ce deuxième rendez-vous sans modification du premier.
- Affichage du rendez-vous dans la vue Agenda.
- Passage en anglais et en thème sombre ; préférences conservées après rechargement.
- Retour au français et au thème clair.
- Demande de confirmation avant suppression, puis suppression du rendez-vous de test.
- Aucun message d’erreur ou d’avertissement dans la console observée pendant ces essais.

## Vues Semaine et Mois

- Quatre vues disponibles : Jour, Semaine, Mois et Agenda, avec disposition sur deux rangées en affichage mobile.
- Sélection du 18 décembre dans la grille, création d’un rendez-vous et retour à la vue Mois avec le compteur mis à jour.
- Aperçu du rendez-vous dans la semaine du 14 au 20 décembre ; absence de ce rendez-vous dans la semaine suivante.
- Ouverture de la journée du 18 décembre depuis la vue Semaine.
- Navigation du 31 décembre au 31 janvier, puis au 28 février sans saut de mois.
- Suppression du rendez-vous de test avec retour à la vue Mois et compteur remis à zéro.
- Vérification en français et anglais, en thèmes clair et sombre, avec un écran de 390 × 844 pixels.
- Essai sur écran de 320 pixels de large et adaptation de la grille pour conserver les sept jours visibles avec le texte standard.
- Tests des semaines à cheval sur deux années, des mois de quatre à six rangées et de février bissextile.

## Présentation inspirée de la référence

- Inspection du fond sombre, de la carte découverte, du sélecteur de cinq jours, des cartes teintées et du bouton d’ajout flottant en 390 × 844 pixels.
- Vérification de la présentation claire en anglais et de la grille mensuelle sur un écran de 320 pixels.
- Ouverture d’un exemple dans un formulaire prérempli ; son enregistrement explicite crée un nouveau rendez-vous avec un identifiant propre.
- Changement de couleur vers orange, enregistrement puis rechargement : rendez-vous et couleur conservés.
- Affichage du rendez-vous dans les vues Mois et Semaine, puis suppression du rendez-vous de test.
- Personnalisation temporaire du prénom et conservation après rechargement ; prénom de test ensuite retiré.
- Ouverture et fermeture de la découverte scientifique ; lien vers la source NASA visible.
- Le bouton flottant ouvre un formulaire vide à la date sélectionnée ; annuler conserve le calendrier.
- La journée exemple est signalée dans l’interface et reste indépendante du stockage jusqu’à un enregistrement explicite.
- Aucun message d’erreur ou d’avertissement observé dans la console pendant ces essais.

## Contrôles natifs restant à réaliser

- Exécution sur appareil Android et iPhone, y compris retour système et clavier.
- Essais VoiceOver et TalkBack, texte agrandi et contrastes mesurés.
- Vérification du stockage natif après fermeture forcée et réouverture.
- Installation d’une version mobile signée et parcours complet sur les plateformes cibles.

L’export des bundles et l’aperçu Web ne valident pas à eux seuls le fonctionnement natif.

## Dépendances

Les versions ont été alignées sur Expo SDK 57 et les dépendances natives en double ont été corrigées. Les mises à jour compatibles de l’audit npm ont été appliquées.

L’audit de cet environnement signale encore 6 alertes : 3 élevées et 3 modérées. Elles concernent les chaînes `decode-uri-component` / `query-string` / Expo Router et `minimatch` / `@expo/fingerprint` / Expo. Leur traitement reste à évaluer avant une diffusion publique, en conservant une combinaison de versions compatible avec le SDK. Rejouer `npm audit` pour connaître l’état au moment de la reprise.
