# Vérifications de la première version

Date : 12 décembre 2026. Branche : `codex/lifeflow-calendar`.

## Contrôles du code

- TypeScript strict : réussi.
- Lint Expo : réussi.
- Tests automatisés : 10 réussis, couvrant dates, années bissextiles, changements de jour en Europe/Paris, chevauchements, modification sans doublon, validation du stockage, erreurs de lecture/écriture et concurrence avec le chargement initial.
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

## Contrôles restant à réaliser

- Exécution sur appareil Android et iPhone, y compris retour système et clavier.
- Essais VoiceOver et TalkBack, texte agrandi et contrastes mesurés.
- Vérification du stockage natif après fermeture forcée et réouverture.
- Installation d’une version mobile signée et parcours complet sur les plateformes cibles.

L’export des bundles et l’aperçu Web ne valident pas à eux seuls le fonctionnement natif.

## Dépendances

Les versions ont été alignées sur Expo SDK 57 et les dépendances natives en double ont été corrigées. Les mises à jour compatibles de l’audit npm ont été appliquées.

L’audit de cet environnement signale encore 6 alertes : 3 élevées et 3 modérées. Elles concernent les chaînes `decode-uri-component` / `query-string` / Expo Router et `minimatch` / `@expo/fingerprint` / Expo. Leur traitement reste à évaluer avant une diffusion publique, en conservant une combinaison de versions compatible avec le SDK. Rejouer `npm audit` pour connaître l’état au moment de la reprise.
