/* Données du site — [français, anglais]. Les prix sont en francs CFA (XAF). */
window.BJ = {
CG:'242064962355', FR:'33758107043',
PHONE_CG:'+242 06 496 23 55', PHONE_FR:'+33 7 58 10 70 43',

branches:[
 {id:'market',n:'BJ MARKET',c:'var(--market)',hex:'#1E6B3A',
  tag:['Grande distribution','Retail & groceries'],
  short:['Produits alimentaires et non alimentaires, en gros et au détail, au juste prix.','Food and household products, wholesale and retail, at fair prices.'],
  status:['Ouverture prochaine','Opening soon'],
  intro:['Votre supermarché de proximité à Fond Tié-Tié. Riz, farine, huile, sucre, produits frais, hygiène et entretien : achetez au sac ou au bidon pour votre commerce, ou au kilo et au litre pour la maison.','Your neighbourhood supermarket in Fond Tié-Tié. Rice, flour, oil, sugar, fresh food, hygiene and cleaning products: buy by the bag or drum for your business, or by the kilo and litre for your home.'],
  list:[['Épicerie, boissons, produits frais','Groceries, drinks, fresh food'],['Prix de gros pour les boutiques et restaurants','Wholesale prices for shops and restaurants'],['Hygiène, entretien, bébé, papeterie','Hygiene, cleaning, baby, stationery'],['Commande en ligne, retrait au dépôt ou livraison BJ DELIVERY','Order online, collect at the depot or BJ DELIVERY'],['Paiement en espèces ou par mobile money','Pay in cash or by mobile money']],
  hours:['Lun–sam 8 h–20 h · dim 9 h–14 h','Mon–Sat 8am–8pm · Sun 9am–2pm'], place:['Fond Tié-Tié, Pointe-Noire','Fond Tié-Tié, Pointe-Noire'],
  cta:'boutique.html?b=market', ctaL:['Voir les produits','Browse products'], wa:'CG'},
 {id:'game',n:'BJ GAME',c:'var(--game)',hex:'#4A23A8',
  tag:['Salle de jeux','Gaming lounge'],
  short:['Consoles PS4 et PS3, tournois chaque samedi, salle ouverte même pendant les coupures.','PS4 and PS3 consoles, Saturday tournaments, open even during power cuts.'],
  status:['Ouverte','Open now'],
  intro:['Jouez entre amis sur PS4 et PS3 : football, combat, action. La salle a son groupe électrogène : on joue même pendant les délestages.','Play with friends on PS4 and PS3: football, fighting, action. The lounge has its own generator, so the games go on during power cuts.'],
  list:[['2 consoles PS4 et 1 console PS3','2 PS4 consoles and 1 PS3'],['Football, combat, action','Football, fighting, action games'],['Tournoi chaque samedi, un prix pour le gagnant','Tournament every Saturday with a prize'],['Recharge de téléphone sur place','Phone charging on site'],['Salle propre et surveillée','Clean, supervised room']],
  hours:['Tous les jours 10 h–22 h','Every day 10am–10pm'], place:['Pointe-Noire','Pointe-Noire'],
  rows:[[['Match de football (10–12 min)','Football match (10–12 min)'],200],[['1 heure sur un poste','1 hour on a console'],1000],[['Forfait 3 heures','3-hour pass'],2500],[['Carte fidélité : 10 matchs payés, 2 offerts','Loyalty card: pay 10 matches, get 2 free'],2000],[['Abonnement mensuel, heures creuses (avant 15 h)','Monthly pass, off-peak (before 3pm)'],10000],[['Inscription au tournoi du samedi','Saturday tournament entry'],1000]],
  note:['Pas d’élèves en uniforme pendant les heures de cours.','No pupils in school uniform during school hours.'],
  cta:'reservation.html?s=game-1h', ctaL:['Réserver un poste','Book a console'], wa:'CG'},
 {id:'secretary',n:'BJ SECRETARY',c:'var(--secretary)',hex:'#D9701F',
  tag:['Secrétariat · Cybercafé','Office services · Cybercafé'],
  short:['Impression, connexion internet, CV, démarches en ligne et formation informatique.','Printing, internet access, CVs, online paperwork and computer training.'],
  status:['Ouverture prochaine','Opening soon'],
  intro:['Un secrétariat qui vous aide vraiment : on imprime, on tape, on scanne, et on vous accompagne pour remplir vos dossiers en ligne.','An office service that really helps: we print, type and scan, and we guide you through your online applications.'],
  list:[['Photocopie, impression, scan','Copying, printing, scanning'],['Connexion internet sur poste','Internet on our computers'],['Saisie, CV et lettres de motivation','Typing, CVs and cover letters'],['Plastification, reliure, photos d’identité','Laminating, binding, ID photos'],['Aide aux démarches en ligne','Help with online forms'],['Formation informatique','Computer training']],
  hours:['Lun–sam 8 h–19 h','Mon–Sat 8am–7pm'], place:['Pointe-Noire','Pointe-Noire'],
  rows:[[['Photocopie noir et blanc A4','A4 black & white copy'],50],[['Impression noir et blanc (page)','Black & white print (page)'],100],[['Impression couleur (page)','Colour print (page)'],300],[['Scan et envoi par e-mail','Scan and e-mail'],300],[['Internet sur poste — 30 min','Internet — 30 min'],300],[['Internet sur poste — 1 h','Internet — 1 hour'],500],[['Saisie d’une page','Typing (per page)'],500],[['Plastification','Laminating'],500],[['Reliure','Binding'],1000],[['Photos d’identité (planche de 4)','ID photos (set of 4)'],1500],[['CV mis en page','Formatted CV'],2500],[['Lettre de motivation','Cover letter'],2000],[['Aide à une démarche en ligne','Help with an online form'],[2000,5000]],[['Formation informatique','Computer training'],null]],
  note:['Tarif étudiant : −20 % sur la photocopie au-delà de 50 pages.','Student rate: −20% on copies over 50 pages.'],
  cta:'reservation.html?s=sec-rdv', ctaL:['Prendre rendez-vous','Book an appointment'], wa:'CG'},
 {id:'travel',n:'BJ TRAVEL',c:'var(--travel)',hex:'#17306E',
  tag:['Voyage · Campus France','Travel · Study in France'],
  short:['Accompagnement Campus France et mobilité internationale, de Pointe-Noire jusqu’à votre arrivée.','Campus France support and international mobility, from Pointe-Noire to your arrival.'],
  status:['En activité','Active'],
  intro:['Votre conseiller vit et étudie en France : il connaît la procédure de l’intérieur. Orientation honnête, dossier solide, préparation à l’entretien, puis accueil à l’arrivée.','Your adviser lives and studies in France and knows the process first-hand: honest guidance, a strong application, interview preparation, then a welcome on arrival.'],
  list:[['Choix des formations et compte Études en France','Choosing programmes and the Études en France account'],['Relecture du dossier et lettre de motivation','Application and cover-letter review'],['Simulation de l’entretien Campus France','Campus France interview practice'],['Préparation du dossier de visa','Visa file preparation'],['Logement et accueil en France (pack Premium)','Housing search and arrival support (Premium)'],['Billets d’avion et assurance voyage sur devis','Flights and travel insurance on quotation']],
  hours:['Sur rendez-vous, lun–sam 9 h–18 h (heure de Paris)','By appointment, Mon–Sat 9am–6pm (Paris time)'], place:['Pointe-Noire et France','Pointe-Noire and France'],
  rows:[[['Diagnostic (20 min, WhatsApp ou au bureau)','Assessment (20 min, WhatsApp or office)'],0],[['Pack Essentiel','Essential pack'],75000],[['Pack Complet','Complete pack'],150000],[['Pack Premium','Premium pack'],250000],[['Préparation d’entretien seule (2 séances)','Interview preparation only (2 sessions)'],25000]],
  note:['Paiement en deux fois : 50 % à la signature, 50 % au dépôt du dossier. Nous ne garantissons ni l’admission ni le visa : ces décisions appartiennent aux établissements et au consulat. Les frais officiels sont payés directement par la famille.','Payment in two parts: 50% on signing, 50% when the file is submitted. We guarantee neither admission nor visa: those decisions belong to the institutions and the consulate. Official fees are paid directly by the family.'],
  cta:'reservation.html?s=travel-diag', ctaL:['Diagnostic gratuit','Free assessment'], wa:'FR'},
 {id:'delivery',n:'BJ DELIVERY',c:'var(--delivery)',hex:'#2B8DB3',
  tag:['Livraison à la demande','On-demand delivery'],
  short:['Courses, repas et colis livrés chez vous. Vous payez à la réception.','Groceries, meals and parcels delivered to your door. Pay on delivery.'],
  status:['Bientôt disponible','Coming soon'],
  intro:['Plus besoin de vous déplacer : passez commande en ligne ou envoyez votre liste sur WhatsApp. Nous achetons chez BJ MARKET, BJ RESTAURANT ou nos boutiques partenaires, et nous livrons.','No need to go out: order online or send your list on WhatsApp. We buy from BJ MARKET, BJ RESTAURANT or partner shops, and deliver.'],
  list:[['Livraison de courses et de repas','Grocery and meal delivery'],['Colis et courses à la demande','Parcels and errands on demand'],['Commandes de la diaspora, payées depuis l’étranger','Diaspora orders, paid from abroad'],['Devis écrit avant tout achat','Written quote before any purchase'],['Photo du ticket et du colis avant le départ','Photo of receipt and parcel before departure']],
  hours:['Tous les jours 8 h–20 h (dès le lancement)','Every day 8am–8pm (from launch)'], place:['Tout Pointe-Noire','All of Pointe-Noire'],
  rows:[[['Zone A — Fond Tié-Tié et quartiers voisins (moins de 2 km)','Zone A — Fond Tié-Tié and nearby (under 2 km)'],1000],[['Zone B — quartiers proches (2 à 5 km)','Zone B — nearby districts (2–5 km)'],1500],[['Zone C — reste de la ville (plus de 5 km)','Zone C — rest of the city (over 5 km)'],2500],[['Charge lourde (par sac ou bidon après le premier)','Heavy item (per bag or drum after the first)'],500],[['Achat hors boutique partenaire','Purchase outside partner shops'],['5 % du panier, min. 500 F','5% of basket, min. 500 F']],[['Commande BJ MARKET de 50 000 F ou plus','BJ MARKET order of 50,000 F or more'],['Livraison offerte','Free delivery']],[['Camion ou remorque','Truck or trailer'],null]],
  note:['Le suivi GPS en temps réel n’est pas encore disponible : le livreur vous appelle au départ et à l’arrivée.','Real-time GPS tracking is not available yet: the rider calls you on departure and on arrival.'],
  cta:'delivery.html#course', ctaL:['Demander une course','Request a delivery'], wa:'CG'},
 {id:'restaurant',n:'BJ RESTAURANT',c:'var(--restaurant)',hex:'#A8231F',
  tag:['Restauration','Restaurant'],
  short:['Cuisine congolaise maison, sur place, à emporter ou livrée.','Home-style Congolese cooking, eat in, takeaway or delivered.'],
  status:['En activité','Open'],
  intro:['Une cuisine maison préparée chaque jour avec des produits frais : poulet et poisson braisés, saka-saka, liboké… À déguster sur place, à emporter ou livrés par BJ DELIVERY.','Home cooking made fresh every day: grilled chicken and fish, saka-saka, liboké… Eat in, take away or have it delivered by BJ DELIVERY.'],
  list:[['Repas sur place et à emporter','Eat in and takeaway'],['Commande en ligne','Online ordering'],['Réservation de table','Table booking'],['Plateaux pour vos événements','Catering for your events']],
  hours:['Tous les jours 11 h–22 h','Every day 11am–10pm'], place:['Pointe-Noire','Pointe-Noire'],
  cta:'restaurant.html#menu', ctaL:['Voir le menu','See the menu'], wa:'CG'}
],

/* Catégories BJ MARKET (visuels issus de l'affiche BJ MARKET) */
cats:[
 ['epicerie',['Épicerie','Groceries']],['boissons',['Boissons','Drinks']],['laitiers',['Laitiers & œufs','Dairy & eggs']],
 ['fruits-legumes',['Fruits & légumes','Fruit & vegetables']],['boucherie',['Boucherie & poissonnerie','Meat & fish']],
 ['hygiene',['Hygiène & beauté','Health & beauty']],['entretien',['Entretien','Cleaning']],['bebe',['Bébé','Baby']],
 ['papeterie',['Papeterie','Stationery']],['maison',['Maison & cuisine','Home & kitchen']],['electronique',['Électronique','Electronics']],['mode',['Mode & accessoires','Fashion']]
],

/* Produits — prix indicatifs estimés, à confirmer avant l'ouverture */
products:[
 ['m-riz25','market','epicerie',['Riz parfumé — sac 25 kg','Fragrant rice — 25 kg bag'],18500,1],
 ['m-riz5','market','epicerie',['Riz parfumé — 5 kg','Fragrant rice — 5 kg'],4200,1],
 ['m-farine25','market','epicerie',['Farine de blé — sac 25 kg','Wheat flour — 25 kg bag'],15000,0],
 ['m-huile25','market','epicerie',['Huile végétale — bidon 25 L','Vegetable oil — 25 L drum'],27000,1],
 ['m-huile5','market','epicerie',['Huile végétale — 5 L','Vegetable oil — 5 L'],6000,0],
 ['m-huile1','market','epicerie',['Huile végétale — 1 L','Vegetable oil — 1 L'],1300,0],
 ['m-sucre1','market','epicerie',['Sucre en poudre — 1 kg','Granulated sugar — 1 kg'],900,1],
 ['m-sucre5','market','epicerie',['Sucre en poudre — 5 kg','Granulated sugar — 5 kg'],4300,0],
 ['m-spag','market','epicerie',['Spaghetti — 500 g','Spaghetti — 500 g'],500,0],
 ['m-tomate','market','epicerie',['Concentré de tomate — 400 g','Tomato paste — 400 g'],600,0],
 ['m-sardine','market','epicerie',['Sardines à l’huile — boîte','Sardines in oil — can'],500,0],
 ['m-cubes','market','epicerie',['Bouillon cubes — boîte de 100','Stock cubes — box of 100'],2000,0],
 ['m-sel','market','epicerie',['Sel fin — 1 kg','Fine salt — 1 kg'],300,0],
 ['m-eau15','market','boissons',['Eau minérale — 1,5 L','Mineral water — 1.5 L'],500,1],
 ['m-eau6','market','boissons',['Eau minérale — pack 6 × 1,5 L','Mineral water — 6 × 1.5 L'],2800,0],
 ['m-soda','market','boissons',['Soda — canette 33 cl','Soft drink — 33 cl can'],500,0],
 ['m-jus','market','boissons',['Jus de fruits — 1 L','Fruit juice — 1 L'],1200,0],
 ['m-lait','market','laitiers',['Lait en poudre — 400 g','Powdered milk — 400 g'],3000,1],
 ['m-laituht','market','laitiers',['Lait UHT — 1 L','UHT milk — 1 L'],1100,0],
 ['m-oeufs','market','laitiers',['Œufs — plateau de 30','Eggs — tray of 30'],3500,1],
 ['m-savon','market','hygiene',['Savon de toilette','Bar of soap'],300,0],
 ['m-dent','market','hygiene',['Dentifrice — 100 ml','Toothpaste — 100 ml'],800,0],
 ['m-pq','market','hygiene',['Papier toilette — 4 rouleaux','Toilet paper — 4 rolls'],1200,0],
 ['m-lessive','market','entretien',['Lessive en poudre — 1 kg','Washing powder — 1 kg'],1500,1],
 ['m-javel','market','entretien',['Eau de Javel — 1 L','Bleach — 1 L'],700,0],
 ['m-vaisselle','market','entretien',['Liquide vaisselle — 750 ml','Washing-up liquid — 750 ml'],1000,0],
 ['m-couches','market','bebe',['Couches bébé — paquet','Baby nappies — pack'],5500,0],
 ['m-cahier','market','papeterie',['Cahier 100 pages','100-page exercise book'],300,0],
 ['m-stylos','market','papeterie',['Stylos — lot de 10','Pens — pack of 10'],1000,0],
 ['m-rame','market','papeterie',['Ramette papier A4 — 500 feuilles','A4 paper — 500 sheets'],4000,0]
],
fresh:['fruits-legumes','boucherie','maison','electronique','mode'],

/* Menu BJ RESTAURANT — proposition, prix indicatifs */
menuCats:[['plats',['Plats','Mains']],['grill',['Grillades','Grill']],['acc',['Accompagnements','Sides']],['boissons',['Boissons','Drinks']]],
menu:[
 ['r-poulet-braise','plats',['Poulet braisé','Grilled chicken'],['Demi-poulet mariné, braisé au feu de bois','Half chicken, marinated and charcoal-grilled'],3500,1],
 ['r-poisson-braise','grill',['Poisson braisé (capitaine ou bar)','Grilled fish (Nile perch or sea bass)'],['Selon arrivage, avec piment et oignons','Catch of the day, with chilli and onions'],5000,1],
 ['r-ntaba','grill',['Ntaba (chèvre braisée)','Ntaba (grilled goat)'],['La portion','Per portion'],4500,0],
 ['r-saka','plats',['Saka-saka au poisson salé','Saka-saka with salted fish'],['Feuilles de manioc, huile de palme','Cassava leaves, palm oil'],2500,1],
 ['r-moambe','plats',['Poulet à la moambe','Chicken in palm-nut sauce'],['Sauce graine traditionnelle','Traditional palm-nut sauce'],3500,0],
 ['r-liboke','plats',['Liboké de poisson','Fish liboké'],['Poisson cuit en feuilles de bananier','Fish steamed in banana leaves'],4000,0],
 ['r-madesu','plats',['Madesu (haricots)','Madesu (beans)'],['Haricots mijotés','Slow-cooked beans'],1500,0],
 ['r-beignets','plats',['Beignets-haricots','Bean fritters & doughnuts'],['La portion','Per portion'],1000,0],
 ['r-foufou','acc',['Foufou','Fufu'],['',''],500,0],['r-riz','acc',['Riz blanc','White rice'],['',''],500,0],
 ['r-plantain','acc',['Bananes plantain frites','Fried plantain'],['',''],1000,0],['r-chikwangue','acc',['Chikwangue','Chikwangue (cassava bread)'],['',''],500,0],
 ['r-bissap','boissons',['Jus de bissap ou de gingembre maison','Homemade hibiscus or ginger juice'],['50 cl','50 cl'],500,0],
 ['r-eau','boissons',['Eau minérale 50 cl','Mineral water 50 cl'],['',''],300,0],['r-soda','boissons',['Soda 33 cl','Soft drink 33 cl'],['',''],600,0]
],

/* Créneaux de réservation (demandes à confirmer par l'équipe) */
book:[
 ['game-1h','game',['BJ GAME — 1 heure sur un poste','BJ GAME — 1 hour on a console'],['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'],0],
 ['game-3h','game',['BJ GAME — forfait 3 heures','BJ GAME — 3-hour pass'],['10:00','13:00','16:00','19:00'],0],
 ['game-tournoi','game',['BJ GAME — tournoi du samedi','BJ GAME — Saturday tournament'],['15:00'],0,[6]],
 ['sec-rdv','secretary',['BJ SECRETARY — aide à une démarche en ligne','BJ SECRETARY — help with an online form'],['08:30','10:00','11:30','14:00','15:30','17:00'],0],
 ['sec-formation','secretary',['BJ SECRETARY — séance de formation informatique','BJ SECRETARY — computer training session'],['09:00','14:00','16:00'],0],
 ['travel-diag','travel',['BJ TRAVEL — diagnostic gratuit (20 min)','BJ TRAVEL — free assessment (20 min)'],['09:00','10:00','11:00','14:00','15:00','16:00','17:00'],0],
 ['travel-entretien','travel',['BJ TRAVEL — préparation à l’entretien','BJ TRAVEL — interview preparation'],['10:00','14:00','16:00'],0],
 ['resto-table','restaurant',['BJ RESTAURANT — réservation de table','BJ RESTAURANT — table booking'],['12:00','12:30','13:00','13:30','19:00','19:30','20:00','20:30'],1]
],

/* Actualités — uniquement des faits connus */
news:[
 ['','market',['Lancement','Launch'],['Le groupe démarre au Congo','The group starts in the Congo'],['BAFOUANA EMPIRE lance ses activités au Congo, avec l’ouverture du dépôt BJ MARKET à Fond Tié-Tié, à Pointe-Noire : la première étape d’un groupe qui veut grandir dans toute l’Afrique.','BAFOUANA EMPIRE is launching in the Congo with the opening of the BJ MARKET depot in Fond Tié-Tié, Pointe-Noire: the first step of a group that aims to grow across Africa.']],
 ['','game',['Événement','Event'],['Tournoi chaque samedi à BJ GAME','Every Saturday: BJ GAME tournament'],['Inscription 1 000 F, un prix pour le gagnant. Réservez votre place en ligne.','Entry 1,000 F, a prize for the winner. Book your place online.']],
 ['','delivery',['Bientôt','Coming soon'],['BJ DELIVERY arrive bientôt','BJ DELIVERY is coming soon'],['Livraison de courses, de repas et de colis dans tout Pointe-Noire, avec paiement à la réception.','Groceries, meals and parcels delivered across Pointe-Noire, pay on delivery.']],
 ['','delivery',['Offre','Offer'],['Première livraison à 500 F','First delivery for 500 F'],['Offre de lancement BJ DELIVERY, valable sur votre première commande livrée.','BJ DELIVERY launch offer, valid on your first delivered order.']]
],

team:[
 {n:'Josias BAFOUANA',img:'josias.jpg',r:['Président-directeur général','Chairman & CEO'],d:['Fondateur de BAFOUANA EMPIRE. Originaire du Congo et installé en France, il est étudiant en Mastère Qualité, Sécurité, Environnement et assistant qualité en alternance dans l’industrie. Coach en développement personnel, il accompagne des étudiants africains dans leurs démarches Campus France. Il fixe la stratégie du groupe et suit personnellement BJ TRAVEL.','Founder of BAFOUANA EMPIRE. Congolese-born and based in France, he is completing a master’s in Quality, Health & Safety and Environment while working as a quality assistant in industry. A personal-development coach, he supports African students with Campus France. He sets the group’s strategy and personally leads BJ TRAVEL.']},
 {n:'Rocyl AMBOKA',img:'rocyl.jpg',r:['Directeur général','Managing Director'],d:['Il dirige les opérations à Pointe-Noire : BJ MARKET au quotidien (achats, stock, ventes, équipe) et l’organisation des livraisons de BJ DELIVERY. Il rend compte chaque soir de l’activité.','He runs operations in Pointe-Noire: day-to-day BJ MARKET (purchasing, stock, sales, staff) and BJ DELIVERY logistics, reporting on activity every evening.']},
 {n:'Joviale N’SIKOU',img:'joviale.jpg',r:['Secrétaire générale','General Secretary'],d:['Elle dirige BJ GAME, BJ SECRETARY et l’accueil de BJ TRAVEL. Trésorière du groupe, elle tient les caisses, centralise les comptes rendus et dépose les recettes à la banque.','She manages BJ GAME, BJ SECRETARY and the BJ TRAVEL front desk. As group treasurer she keeps the tills, centralises reports and banks the takings.']}
],

faq:[
 [['Comment passer une commande ?','How do I place an order?'],['Ajoutez les produits ou les plats au panier, indiquez vos coordonnées puis validez. Votre commande est envoyée à notre équipe sur WhatsApp, qui vous confirme la disponibilité, le total et l’heure de livraison ou de retrait.','Add products or dishes to your basket, enter your details and confirm. Your order is sent to our team on WhatsApp, who confirm availability, the total and the delivery or collection time.']],
 [['Quels moyens de paiement acceptez-vous ?','Which payment methods do you accept?'],['Espèces et mobile money (MTN Mobile Money, Airtel Money) à la livraison ou au retrait. Le paiement en ligne par mobile money et carte bancaire est en cours de mise en place.','Cash and mobile money (MTN Mobile Money, Airtel Money) on delivery or collection. Online payment by mobile money and card is being set up.']],
 [['Les prix affichés sont-ils définitifs ?','Are the prices final?'],['Les prix BJ MARKET et BJ RESTAURANT affichés avant l’ouverture sont indicatifs. Le prix confirmé par notre équipe avant la livraison fait foi.','BJ MARKET and BJ RESTAURANT prices shown before opening are indicative. The price our team confirms before delivery is the one that applies.']],
 [['Ma réservation est-elle confirmée tout de suite ?','Is my booking confirmed immediately?'],['Non. Votre demande est enregistrée « en attente », puis notre équipe vous confirme le créneau par WhatsApp ou par téléphone.','No. Your request is recorded as “pending”, then our team confirms the slot by WhatsApp or phone.']],
 [['Livrez-vous dans tout Pointe-Noire ?','Do you deliver across Pointe-Noire?'],['Oui, dès le lancement de BJ DELIVERY, selon trois zones tarifaires (A, B, C). En attendant, le retrait au dépôt BJ MARKET est possible.','Yes, from the BJ DELIVERY launch, with three price zones (A, B, C). Meanwhile, you can collect from the BJ MARKET depot.']],
 [['BJ TRAVEL garantit-il le visa ?','Does BJ TRAVEL guarantee a visa?'],['Non. Personne ne peut garantir une admission ou un visa : ces décisions appartiennent aux établissements et au consulat. Nous vous aidons à présenter le meilleur dossier possible.','No. Nobody can guarantee admission or a visa: those decisions belong to the institutions and the consulate. We help you present the strongest possible application.']],
 [['Puis-je créer un compte client ?','Can I create a customer account?'],['L’espace client avec connexion sécurisée est en cours de configuration. En attendant, vos commandes et réservations sont gardées sur votre appareil dans « Mon espace ».','The customer area with secure login is being set up. Meanwhile, your orders and bookings are kept on your device under “My account”.']]
]
};
