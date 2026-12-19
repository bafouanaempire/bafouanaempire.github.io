# Site BAFOUANA EMPIRE · BJ MULTI SERVICES — v2 (refonte décembre 2026)

Site statique bilingue (FR par défaut / EN), sans serveur, hébergé sur GitHub Pages.

## Structure
| Fichier | Rôle |
|---|---|
| `index.html` … `conditions.html` | 18 pages (titre, description, Open Graph propres à chaque page) |
| `assets/css/site.css` | Design system : couleurs du groupe et des 6 branches, typographies (Sora / Inter), boutons, cartes, formulaires, navigation, règles d'accessibilité |
| `assets/js/data.js` | **Tout le contenu modifiable** : branches, tarifs, produits, menu, créneaux de réservation, actualités, équipe, FAQ — chaque texte en `['français','anglais']` |
| `assets/js/app.js` | En-tête, pied de page, langue, recherche, panier, commande, réservations, espace client local, formulaires |
| `assets/img/`, `assets/video/` | Images optimisées et vidéos (issues des GIF) |
| `sitemap.xml`, `robots.txt`, `404.html` | Référencement |

## Modifier un prix ou un produit
Ouvrir `assets/js/data.js` :
- produit : `['id','market','categorie',['Nom FR','Name EN'],prix,vedette(1/0)]`
- plat : `['id','categorie',['Nom FR','Name EN'],['Description FR','EN'],prix,vedette]`
- tarif de service : dans `rows` de la branche.

## Ce qui fonctionne réellement
- Panier (enregistré sur l'appareil), choix retrait / livraison par zone, calcul des frais, livraison offerte dès 50 000 F de BJ MARKET.
- Validation de commande → numéro de commande + message WhatsApp prêt à envoyer (+242 06 496 23 55).
- Réservations (BJ GAME, SECRETARY, TRAVEL, RESTAURANT) → statut « en attente » + message WhatsApp ; créneaux passés désactivés ; tournoi uniquement le samedi.
- Demande de course BJ DELIVERY avec estimation des frais ; demandes de devis SECRETARY et TRAVEL.
- « Mon espace » : commandes, réservations et coordonnées **enregistrées sur l'appareil uniquement**, effaçables.
- Recherche globale (touche `/`), FR/EN mémorisé, menu mobile, réduction des animations respectée.

## Ce qui est volontairement indiqué « bientôt disponible »
- Comptes clients avec connexion, factures, suivi en temps réel, tableau de bord administrateur, rôles (client / employé / responsable / admin), blocage serveur des doubles réservations → nécessite **Firebase** (Auth + Firestore + règles de sécurité).
- Paiement en ligne (MTN MoMo, Airtel Money, Visa/Mastercard) → nécessite un **compte marchand** ou un agrégateur agréé. Aucune clé secrète ne doit être placée dans ce code.

## À valider avant mise en production
- Prix BJ MARKET et menu BJ RESTAURANT : **estimations** à confirmer.
- Horaires proposés.
- Mentions légales, confidentialité, CGV : brouillons à faire relire (RCCM et NIU à compléter après l'ACPCE).
- Vidéos et visuels : illustrations, signalées comme telles.

## Tests réalisés (19/12/2026)
- 18 pages × 2 langues × 2 tailles d'écran (1366 px et 390 px) : 0 erreur JavaScript, 0 débordement horizontal.
- Parcours testés : ajout au panier, changement de zone, total, réservation d'une table, affichage dans « Mon espace », menu mobile et sous-menu.
- Lighthouse non mesuré.
