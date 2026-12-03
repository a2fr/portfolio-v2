import type { Experience } from "./types";

export const piloteat: Experience = {
  slug: "piloteat",
  title: "Piloteat",
  stack: ["Angular", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Vercel"],
  links: ["https://kashmir-lounge.piloteat.com"],
  accent: "#f0b52a",
  copy: {
    fr: {
      tagline: "Un SaaS pour la restauration, en service aujourd'hui avec un vrai restaurant pilote : Kashmir Lounge.",
      facts: [
        ["Rôle", "Cofondateur et ingénieur full-stack"],
        ["Période", "Depuis juin 2026"],
        ["Résultat", "Déployé et accessible publiquement pour le pilote"],
      ],
      sections: [
        {
          title: "Ce que je construis",
          lines: [
            "Conception et développement, en équipe de deux, d'une plateforme SaaS multi-restaurants : site de commande, écran cuisine temps réel et back-office (carte, statistiques, fidélité, codes promo, QR codes).",
          ],
        },
        {
          title: "Architecture",
          lines: [
            "Angular et TypeScript côté front-end, Supabase et PostgreSQL côté données.", "Authentification, règles d'accès (RLS), 24 fonctions serverless et paiements Stripe, remboursements et litiges compris.",
          ],
        },
        {
          title: "Où en est le projet",
          lines: ["En production depuis novembre 2026 chez un premier restaurant, Kashmir Lounge : commandes et paiements réels.", "Un simulateur d'économies projette environ 90 % de frais en moins par commande face aux plateformes de livraison.", "Produit livré en cinq mois, en équipe de deux, avec des tests unitaires, SQL et E2E Playwright."],
        },
      ],
      linkLabels: ["Kashmir Lounge en ligne"],
      caseStudy: {
        architecture: {
          intro: "Deux applications Angular partagent un seul backend Supabase. Tout ce qui touche à l'argent ou aux droits d'accès se décide dans la base ou dans une fonction serveur, jamais dans le navigateur.",
          layers: [
            {
              title: "Dans le navigateur",
              nodes: [
                {
                  name: "Site du restaurant",
                  note: "Carte, commande et suivi de commande. Seules les pages publiques sont rendues côté serveur."
                },
                {
                  name: "Kitchen",
                  note: "Commandes en direct, disponibilité des plats et réservations. L'équipe se connecte avec un code PIN."
                },
                {
                  name: "Manager",
                  note: "Back-office : carte, clients, fidélité, statistiques. Comptes nominatifs uniquement."
                }
              ],
              flow: "Requêtes, fonctions SQL et temps réel, le tout sous sécurité au niveau des lignes"
            },
            {
              title: "Supabase",
              nodes: [
                {
                  name: "PostgreSQL",
                  note: "Une seule base pour tous les restaurants. Les prix et les règles d'accès vivent dans des fonctions SQL."
                },
                {
                  name: "Temps réel",
                  note: "Pousse chaque changement de commande vers l'écran cuisine de son restaurant."
                },
                {
                  name: "24 fonctions edge",
                  note: "Paiements, remboursements, réservations et e-mails, écrits contre des ports injectés pour être testés sans réseau."
                },
                {
                  name: "Tâches planifiées",
                  note: "Réconciliation des paiements chaque minute, file d'e-mails chaque heure."
                }
              ],
              flow: "Appels d'API à l'aller, webhooks signés au retour"
            },
            {
              title: "Services extérieurs",
              nodes: [
                {
                  name: "Stripe",
                  note: "Paiement, remboursements et litiges, sur le compte du restaurant lui-même."
                },
                {
                  name: "Resend",
                  note: "E-mails de relance, avec les événements de remise, de rejet et de plainte."
                },
                {
                  name: "Vercel",
                  note: "Hébergement, un projet par restaurant, avec un contrôle au build qui vérifie que la base est à jour."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Deux applications, une frontière",
              text: "Kitchen fait tourner le service, Manager fait tourner le business. Ce sont deux projets Angular séparés, avec leurs propres dépendances et déploiements, qui ne partagent que le backend. L'écran cuisine ne dépend jamais d'une fonction serveur pendant le service."
            },
            {
              title: "Rendu",
              text: "L'accueil, la carte, la page de commande et les pages légales sont rendues côté serveur et mises en cache deux minutes, car ce sont elles que lisent les moteurs de recherche. Si le rendu échoue ou dépasse six secondes, le visiteur reçoit la version navigateur."
            },
            {
              title: "E-mails",
              text: "Les relances passent par une table d'envoi. Un worker réserve chaque message pour une durée limitée, l'envoie avec une clé d'idempotence et ne le renvoie jamais quand le résultat est incertain. La désinscription se fait en un clic."
            }
          ]
        },
        decisions: [
          {
            title: "Une commande n'existe qu'une fois le paiement confirmé par Stripe",
            problem: "Un navigateur peut se fermer avant que le client revienne de la page de paiement, et un montant envoyé par le navigateur n'est pas fiable.",
            options: "Créer la commande d'abord et la marquer payée sur la page de retour, ou ne la créer que depuis le webhook de Stripe.",
            choice: "Une fonction serveur fait calculer et figer le montant par la base, puis ouvre la session de paiement. Le webhook signé ne crée la commande que si la session, le compte et le montant correspondent à la ligne figée. Un verrou de ligne rend inoffensif un événement rejoué.",
            cost: "La commande dépend désormais de l'arrivée d'un webhook. Un audit interne mené avant le lancement a montré qu'un webhook perdu signifiait de l'argent encaissé sans commande : une tâche relit donc chaque minute les sessions en attente chez Stripe et les confirme par le même chemin de code."
          },
          {
            title: "Encaisser sur le compte Stripe du restaurant, Connect en veille",
            problem: "Une plateforme Stripe Connect en service réel exige une société immatriculée, que Piloteat n'avait pas encore quand le premier restaurant était prêt à vendre.",
            options: "Attendre la société, ou encaisser directement sur le compte du restaurant.",
            choice: "Le mode d'encaissement est un réglage de configuration. Le mode direct utilise une clé restreinte du compte du restaurant, et le code Connect reste en place : y revenir ne demande aucun changement de code.",
            cost: "Un seul restaurant par configuration et aucune commission de plateforme. Chaque appel Stripe doit porter les options de compte, et un code antérieur au mode direct ne doit jamais être redéployé tant qu'il est actif."
          },
          {
            title: "Isoler les restaurants dans la base, avec deux niveaux d'identité",
            problem: "Tous les restaurants partagent une base, et la tablette de cuisine sert à une équipe qui n'a pas de compte e-mail.",
            options: "Filtrer par restaurant dans le code applicatif, donner une base à chaque restaurant, ou l'imposer par la sécurité au niveau des lignes.",
            choice: "Chaque table porte l'identifiant du restaurant, et les règles appellent une seule fonction SQL qui vérifie l'appartenance et le rang (cuisine, gérant, propriétaire). La cuisine reçoit une session anonyme élevée pour douze heures par un code PIN haché, aux tentatives limitées. Une seconde fonction ignore les sessions PIN : la facturation et les réglages de paiement exigent un compte nominatif.",
            cost: "Une grande part de la logique vit en SQL et demande sa propre suite de tests : 141 scripts SQL vérifient règles et privilèges dans des transactions annulées. Au début, les privilèges des tables étaient plus larges que ce que supposaient les règles, et il a fallu les resserrer."
          },
          {
            title: "Écran cuisine : le temps réel, plus un rechargement qui ne s'arrête jamais",
            problem: "Une commande que la cuisine ne voit pas, c'est un client qui attend. Le Wi-Fi d'une tablette décroche, et une mise à jour en temps réel peut arriver sans ses colonnes volumineuses.",
            options: "Le temps réel seul, l'interrogation périodique seule, ou les deux.",
            choice: "Le temps réel donne la vitesse. Chaque abonnement ou reconnexion recharge la liste complète des commandes actives, un rechargement tourne toutes les 30 secondes quel que soit l'état de la connexion, et les mises à jour sont fusionnées dans la commande au lieu de la remplacer. Un bandeau prévient l'équipe après deux secondes hors ligne.",
            cost: "Des requêtes redondantes toute la journée, et deux chemins qui doivent donner le même résultat. Sans temps réel, une commande peut mettre jusqu'à 30 secondes à apparaître."
          },
          {
            title: "Reconstruire l'historique des migrations depuis la production",
            problem: "En août 2026, l'historique distant des migrations était vide, et une ancienne migration supprimait la table des commandes : rejouer l'historique aurait effacé les commandes du restaurant.",
            options: "Réparer l'historique à la main, continuer à appliquer le SQL manuellement, ou repartir de ce que contenait réellement la production.",
            choice: "Les 23 anciennes migrations ont été archivées et une base de départ reconstruite depuis un export de la production. Depuis, un script sauvegarde la production, un autre restaure la sauvegarde dans un conteneur jetable et compare le nombre de lignes de chaque table, et le build signale les migrations absentes de la base.",
            cost: "La base de départ a perdu une colonne sur laquelle le site filtrait encore : chaque page de restaurant échouait en HTTP 400 jusqu'à une migration corrective, deux jours plus tard."
          }
        ],
        results: {
          metrics: [
            {
              value: "6 nov. 2026",
              label: "Commande en ligne avec paiement par carte en service chez Kashmir Lounge",
              how: "Le jour où l'option a été activée en production, sur le compte Stripe du restaurant."
            },
            {
              value: "24 · 176",
              label: "Fonctions edge et migrations de base de données",
              how: "Comptées dans le dépôt le 27 novembre 2026."
            },
            {
              value: "458 + 141",
              label: "Fichiers de tests, plus les scripts de tests SQL",
              how: "357 specs unitaires, 63 specs Playwright et 38 tests de fonctions. Les scripts SQL vérifient règles et privilèges."
            },
            {
              value: "30 s",
              label: "Attente maximale avant que la cuisine voie une commande sans temps réel",
              how: "L'intervalle du rechargement qui tourne quel que soit l'état de la connexion."
            },
            {
              value: "1 200+",
              label: "Commits en cinq mois, en équipe de deux",
              how: "Historique Git de la branche principale, avec 170+ pull requests fusionnées. Cela mesure l'activité, pas la qualité."
            },
            {
              value: "≈ 90 %",
              label: "De frais en moins par commande face aux plateformes de livraison",
              how: "Une projection du simulateur d'économies du produit, pas une mesure en production."
            }
          ],
          limits: [
            "Un seul restaurant est en production. La conception multi-restaurants est éprouvée par les tests et les instances de démonstration, pas encore par plusieurs restaurants payants.",
            "Il n'y a pas encore de serveur d'intégration continue : les tests, les garde-fous de bout en bout et le contrôle des migrations tournent sur la machine du développeur et au build.",
            "Le mode Stripe direct ne sert qu'un restaurant par configuration.",
            "Le lancement est trop récent pour des résultats business : aucun volume de commandes ne mérite encore d'être publié."
          ],
          next: [
            "Revenir à Stripe Connect une fois la société immatriculée ; le code est déjà en place.",
            "Ouvrir la plateforme à un deuxième restaurant."
          ]
        }
      },
    },
    en: {
      tagline: "A restaurant SaaS, running today with a real pilot restaurant: Kashmir Lounge.",
      facts: [
        ["Role", "Co-founder and full-stack engineer"],
        ["Period", "Since June 2026"],
        ["Result", "Deployed and publicly reachable for the pilot"],
      ],
      sections: [
        {
          title: "What I am building",
          lines: [
            "Designed and built, in a team of two, a multi-restaurant SaaS platform: ordering site, real-time kitchen screen and back office (menu, statistics, loyalty, promo codes, QR codes).",
          ],
        },
        {
          title: "Architecture",
          lines: ["Angular and TypeScript on the front end, Supabase and PostgreSQL for the data.", "Authentication, access rules (RLS), 24 serverless functions and Stripe payments, including refunds and disputes."],
        },
        {
          title: "Where the project stands",
          lines: ["In production since November 2026 at a first restaurant, Kashmir Lounge, with real orders and payments.", "A savings simulator projects about 90% lower fees per order compared with delivery platforms.", "Shipped in five months by a team of two, with unit, SQL and Playwright end-to-end tests."],
        },
      ],
      linkLabels: ["Kashmir Lounge live"],
      caseStudy: {
        architecture: {
          intro: "Two Angular applications share one Supabase backend. Anything that touches money or access rights is decided in the database or in a server function, never in the browser.",
          layers: [
            {
              title: "In the browser",
              nodes: [
                {
                  name: "Restaurant site",
                  note: "Menu, ordering and order tracking. Only the public pages are rendered on the server."
                },
                {
                  name: "Kitchen",
                  note: "Live orders, dish availability and reservations. Staff sign in with a PIN."
                },
                {
                  name: "Manager",
                  note: "Back office: menu, customers, loyalty, statistics. Named accounts only."
                }
              ],
              flow: "Queries, SQL functions and realtime, all under row-level security"
            },
            {
              title: "Supabase",
              nodes: [
                {
                  name: "PostgreSQL",
                  note: "One database for every restaurant. Prices and access rules live in SQL functions."
                },
                {
                  name: "Realtime",
                  note: "Pushes each order change to the kitchen screen of its restaurant."
                },
                {
                  name: "24 edge functions",
                  note: "Payments, refunds, reservations and emails, written against injected ports so they are tested without the network."
                },
                {
                  name: "Scheduled jobs",
                  note: "Payment reconciliation every minute, email outbox every hour."
                }
              ],
              flow: "API calls out, signed webhooks back"
            },
            {
              title: "Outside services",
              nodes: [
                {
                  name: "Stripe",
                  note: "Checkout, refunds and disputes, on the restaurant's own account."
                },
                {
                  name: "Resend",
                  note: "Follow-up emails, with delivery, bounce and complaint events."
                },
                {
                  name: "Vercel",
                  note: "Hosting, one project per restaurant, with a build gate that checks the database is up to date."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Two apps, one boundary",
              text: "Kitchen runs the service, Manager runs the business. They are separate Angular projects with their own dependencies and deployments, and share only the backend. The kitchen screen never depends on a server function during service."
            },
            {
              title: "Rendering",
              text: "The home page, the menu, the order page and the legal pages are rendered on the server and cached for two minutes, because they are what search engines read. If the render fails or takes more than six seconds, the visitor gets the browser version instead."
            },
            {
              title: "Email",
              text: "Follow-up emails go through an outbox table. A worker claims each message under a lease, sends it with an idempotency key, and never sends it again when the outcome is uncertain. Unsubscribing takes one click."
            }
          ]
        },
        decisions: [
          {
            title: "An order exists only once Stripe confirms the payment",
            problem: "A browser can close before the customer comes back from the payment page, and an amount sent by the browser cannot be trusted.",
            options: "Create the order first and mark it paid on the return page, or create it only from Stripe's webhook.",
            choice: "A server function has the database compute and freeze the amount, then opens the Checkout session. The signed webhook creates the order only if the session, the account and the amount match the frozen row. A row lock makes a replayed event harmless.",
            cost: "The order now depends on a webhook arriving. An internal audit before launch found that a lost webhook meant money taken with no order, so a job re-reads pending sessions from Stripe every minute and confirms them through the same code path."
          },
          {
            title: "Charge on the restaurant's own Stripe account, with Connect on standby",
            problem: "A live Stripe Connect platform needs a registered company, which Piloteat did not have yet when the first restaurant was ready to sell.",
            options: "Wait for the company, or take payments directly on the restaurant's account.",
            choice: "The charge mode is a configuration switch. Direct mode uses a restricted key of the restaurant's account, and the Connect code stays in place: going back to it needs no code change.",
            cost: "One restaurant per configuration and no platform commission. Every Stripe call has to carry the account options, and code released before direct mode must never be redeployed while it is active."
          },
          {
            title: "Tenant isolation in the database, with two levels of identity",
            problem: "Every restaurant shares one database, and a kitchen tablet is used by staff who have no email account.",
            options: "Filter by restaurant in application code, give each restaurant its own database, or enforce it with row-level security.",
            choice: "Each tenant table carries the restaurant's id, and the policies call one SQL function that checks membership and rank (kitchen, manager, owner). The kitchen gets an anonymous session raised by a hashed, rate-limited PIN for twelve hours. A second function ignores PIN sessions, so billing and payment settings need a named account.",
            cost: "A large share of the logic lives in SQL and needs its own test suite: 141 SQL scripts check policies and privileges in rolled-back transactions. Early on, table privileges were wider than the policies assumed and had to be tightened."
          },
          {
            title: "Kitchen screen: realtime, plus a reload that never stops",
            problem: "An order the kitchen does not see is a customer left waiting. Tablet Wi-Fi drops, and a realtime update can arrive without its large columns.",
            options: "Realtime alone, polling alone, or both.",
            choice: "Realtime gives the speed. Every subscription or reconnection reloads the full list of active orders, a reload runs every 30 seconds whatever the connection state, and updates are merged into the order instead of replacing it. A banner tells the staff after two seconds offline.",
            cost: "Redundant queries all day, and two paths that must give the same result. With realtime down, an order can take up to 30 seconds to appear."
          },
          {
            title: "Rebuild the migration history from production",
            problem: "In August 2026 the remote migration history was empty, and one old migration dropped the orders table: replaying the history would have erased the restaurant's orders.",
            options: "Repair the history by hand, keep applying SQL manually, or start again from what production really contained.",
            choice: "The 23 old migrations were archived and a baseline was rebuilt from a production dump. Since then a script backs production up, another restores the backup into a disposable container and compares every table's row count, and the build reports migrations missing from the database.",
            cost: "The baseline lost a column the site still filtered on, so every restaurant page failed with an HTTP 400 until a corrective migration two days later."
          }
        ],
        results: {
          metrics: [
            {
              value: "6 Nov 2026",
              label: "Online ordering with card payment live at Kashmir Lounge",
              how: "The day the option was switched on in production, on the restaurant's own Stripe account."
            },
            {
              value: "24 · 176",
              label: "Edge functions and database migrations",
              how: "Counted in the repository on 27 November 2026."
            },
            {
              value: "458 + 141",
              label: "Test files, plus SQL test scripts",
              how: "357 unit specs, 63 Playwright specs and 38 function tests. The SQL scripts check policies and privileges."
            },
            {
              value: "30 s",
              label: "Longest wait before the kitchen sees an order when realtime is down",
              how: "The interval of the reload that runs whatever the connection state."
            },
            {
              value: "1,200+",
              label: "Commits in five months, in a team of two",
              how: "Git history of the main branch, with 170+ merged pull requests. It measures activity, not quality."
            },
            {
              value: "≈ 90%",
              label: "Lower fees per order than delivery platforms",
              how: "A projection from the product's savings simulator, not a measurement in production."
            }
          ],
          limits: [
            "One restaurant is in production. The multi-restaurant design is exercised by tests and demo instances, not yet by several paying restaurants.",
            "There is no CI server yet: the tests, the end-to-end guards and the migration gate run on the developer's machine and at build time.",
            "Direct Stripe mode serves a single restaurant per configuration.",
            "The launch is too recent for business results: there is no order volume worth publishing yet."
          ],
          next: [
            "Go back to Stripe Connect once the company is registered; the code is already in place.",
            "Open the platform to a second restaurant."
          ]
        }
      },
    },
    fil: {
      tagline: "Isang SaaS para sa mga restawran, gumagana na ngayon kasama ang isang tunay na pilot na restawran: Kashmir Lounge.",
      facts: [
        ["Tungkulin", "Co-founder at full-stack engineer"],
        ["Panahon", "Mula Hunyo 2026"],
        ["Resulta", "Naka-deploy at bukas sa publiko para sa pilot"],
      ],
      sections: [
        {
          title: "Ang aking binubuo",
          lines: [
            "Dinisenyo at binuo, sa team na dalawa kami, ang isang SaaS platform para sa maraming restawran: site para sa pag-order, real-time na screen sa kusina at back office (menu, estadistika, loyalty, promo code, QR code).",
          ],
        },
        {
          title: "Arkitektura",
          lines: [
            "Angular at TypeScript sa front end, Supabase at PostgreSQL para sa data.", "Authentication, mga access rule (RLS), 24 na serverless function at mga bayad sa Stripe, kasama ang mga refund at dispute.",
          ],
        },
        {
          title: "Kalagayan ng proyekto",
          lines: [
            "Nasa production mula Nobyembre 2026 sa unang restawran, ang Kashmir Lounge, na may totoong mga order at bayad.", "May savings simulator na nagpapakita ng humigit-kumulang 90% na mas mababang bayarin kada order kumpara sa mga delivery platform.", "Naihatid ang produkto sa loob ng limang buwan ng team na dalawa, na may mga unit, SQL at Playwright E2E test.",
          ],
        },
      ],
      linkLabels: ["Kashmir Lounge online"],
      caseStudy: {
        architecture: {
          intro: "Dalawang Angular application ang nagbabahagi ng iisang Supabase backend. Lahat ng may kinalaman sa pera o sa karapatan sa access ay pinagpapasyahan sa database o sa isang server function, hindi kailanman sa browser.",
          layers: [
            {
              title: "Sa browser",
              nodes: [
                {
                  name: "Site ng restawran",
                  note: "Menu, pag-order at pagsubaybay ng order. Ang mga pampublikong page lang ang nire-render sa server."
                },
                {
                  name: "Kitchen",
                  note: "Mga live na order, availability ng mga putahe at mga reserbasyon. Nagla-log in ang staff gamit ang PIN."
                },
                {
                  name: "Manager",
                  note: "Back office: menu, mga kliyente, loyalty, estadistika. Mga account na may pangalan lang."
                }
              ],
              flow: "Mga query, SQL function at realtime, lahat sa ilalim ng row-level security"
            },
            {
              title: "Supabase",
              nodes: [
                {
                  name: "PostgreSQL",
                  note: "Iisang database para sa lahat ng restawran. Nasa mga SQL function ang mga presyo at mga access rule."
                },
                {
                  name: "Realtime",
                  note: "Ipinapadala ang bawat pagbabago ng order sa screen ng kusina ng restawran nito."
                },
                {
                  name: "24 na edge function",
                  note: "Mga bayad, refund, reserbasyon at email, isinulat gamit ang mga injected port para ma-test nang walang network."
                },
                {
                  name: "Mga naka-schedule na gawain",
                  note: "Reconciliation ng mga bayad kada minuto, pila ng email kada oras."
                }
              ],
              flow: "Mga API call palabas, mga signed webhook pabalik"
            },
            {
              title: "Mga serbisyo sa labas",
              nodes: [
                {
                  name: "Stripe",
                  note: "Checkout, mga refund at dispute, sa sariling account ng restawran."
                },
                {
                  name: "Resend",
                  note: "Mga follow-up na email, kasama ang mga event ng delivery, bounce at reklamo."
                },
                {
                  name: "Vercel",
                  note: "Hosting, isang project kada restawran, na may build gate na tumitingin kung napapanahon ang database."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Dalawang app, isang hangganan",
              text: "Kitchen ang nagpapatakbo ng serbisyo, Manager ang nagpapatakbo ng negosyo. Magkahiwalay silang Angular project na may sariling dependency at deployment, at ang backend lang ang pinagsasaluhan. Hindi kailanman umaasa ang screen ng kusina sa isang server function habang may serbisyo."
            },
            {
              title: "Rendering",
              text: "Ang home page, ang menu, ang page ng order at ang mga legal na page ay nire-render sa server at naka-cache nang dalawang minuto, dahil ito ang binabasa ng mga search engine. Kapag pumalya ang render o lumampas sa anim na segundo, ang bersyon sa browser ang natatanggap ng bisita."
            },
            {
              title: "Email",
              text: "Dumadaan ang mga follow-up na email sa isang outbox table. Inaangkin ng isang worker ang bawat mensahe sa limitadong panahon, ipinapadala ito nang may idempotency key, at hindi na ito ipinapadala ulit kapag hindi tiyak ang kinalabasan. Isang click lang ang pag-unsubscribe."
            }
          ]
        },
        decisions: [
          {
            title: "May order lang kapag nakumpirma na ng Stripe ang bayad",
            problem: "Maaaring magsara ang browser bago makabalik ang kliyente mula sa page ng bayad, at hindi mapagkakatiwalaan ang halagang ipinadala ng browser.",
            options: "Gawin muna ang order at markahang bayad sa return page, o gawin lang ito mula sa webhook ng Stripe.",
            choice: "Ipinapakalkula at ipina-freeze ng isang server function sa database ang halaga, saka binubuksan ang Checkout session. Ginagawa lang ng signed webhook ang order kapag tugma ang session, ang account at ang halaga sa naka-freeze na row. Dahil sa row lock, walang pinsala ang event na naulit.",
            cost: "Nakadepende na ngayon ang order sa pagdating ng webhook. Natuklasan ng isang internal audit bago ang launch na ang nawalang webhook ay perang nasingil nang walang order, kaya may gawaing bumabasa ulit kada minuto ng mga nakabinbing session sa Stripe at kinukumpirma ang mga ito sa parehong code path."
          },
          {
            title: "Singilin sa sariling Stripe account ng restawran, naka-standby ang Connect",
            problem: "Kailangan ng rehistradong kumpanya ang isang live na Stripe Connect platform, na wala pa sa Piloteat noong handa nang magbenta ang unang restawran.",
            options: "Hintayin ang kumpanya, o direktang maningil sa account ng restawran.",
            choice: "Isang configuration switch ang paraan ng paniningil. Gumagamit ang direct mode ng restricted key ng account ng restawran, at nananatili ang code ng Connect: walang kailangang baguhin sa code para bumalik dito.",
            cost: "Isang restawran kada configuration at walang komisyon ang platform. Dapat dala ng bawat Stripe call ang mga opsyon ng account, at ang code na inilabas bago ang direct mode ay hindi dapat i-deploy ulit habang aktibo ito."
          },
          {
            title: "Paghihiwalay ng mga restawran sa database, na may dalawang antas ng pagkakakilanlan",
            problem: "Iisang database ang gamit ng lahat ng restawran, at ang tablet sa kusina ay ginagamit ng staff na walang email account.",
            options: "Mag-filter ayon sa restawran sa application code, bigyan ng sariling database ang bawat restawran, o ipatupad ito gamit ang row-level security.",
            choice: "May id ng restawran ang bawat table, at tumatawag ang mga policy sa iisang SQL function na tumitingin sa pagiging miyembro at ranggo (kusina, manager, may-ari). Nakakakuha ang kusina ng anonymous session na itinataas nang labindalawang oras ng isang naka-hash na PIN na may limitasyon sa mga pagsubok. Binabalewala ng ikalawang function ang mga PIN session, kaya kailangan ng account na may pangalan para sa billing at mga setting ng bayad.",
            cost: "Malaking bahagi ng lohika ang nasa SQL at kailangan nito ng sariling test suite: 141 SQL script ang tumitingin sa mga policy at pribilehiyo sa loob ng mga transaction na nire-rollback. Noong simula, mas malawak ang mga pribilehiyo ng mga table kaysa sa inaakala ng mga policy, at kinailangang higpitan ang mga ito."
          },
          {
            title: "Screen ng kusina: realtime, at isang reload na hindi tumitigil",
            problem: "Ang order na hindi nakikita ng kusina ay kliyenteng naghihintay. Napuputol ang Wi-Fi ng tablet, at maaaring dumating ang realtime update nang wala ang malalaking column nito.",
            options: "Realtime lang, polling lang, o pareho.",
            choice: "Realtime ang nagbibigay ng bilis. Nire-reload ng bawat subscription o reconnection ang buong listahan ng mga aktibong order, may reload kada 30 segundo anuman ang lagay ng koneksyon, at isinasama ang mga update sa order sa halip na palitan ito. May banner na nagsasabi sa staff pagkalipas ng dalawang segundong offline.",
            cost: "Paulit-ulit na query buong araw, at dalawang daan na dapat magbigay ng parehong resulta. Kapag walang realtime, maaaring abutin ng hanggang 30 segundo bago lumabas ang order."
          },
          {
            title: "Buuin muli ang kasaysayan ng mga migration mula sa production",
            problem: "Noong Agosto 2026, walang laman ang remote na kasaysayan ng mga migration, at may lumang migration na nagbubura ng table ng mga order: mabubura sana ang mga order ng restawran kung inulit ang kasaysayan.",
            options: "Ayusin nang mano-mano ang kasaysayan, ituloy ang mano-manong paglalapat ng SQL, o magsimula ulit sa tunay na laman ng production.",
            choice: "In-archive ang 23 lumang migration at bumuo ng bagong baseline mula sa dump ng production. Mula noon, may script na nagba-backup ng production, may isa pang nagre-restore nito sa isang disposable na container at ikinukumpara ang bilang ng row ng bawat table, at iniuulat ng build ang mga migration na wala pa sa database.",
            cost: "Nawala sa baseline ang isang column na ginagamit pa ng site sa pag-filter, kaya pumalya sa HTTP 400 ang bawat page ng restawran hanggang sa isang corrective migration makalipas ang dalawang araw."
          }
        ],
        results: {
          metrics: [
            {
              value: "6 Nob. 2026",
              label: "Live sa Kashmir Lounge ang online na pag-order na may bayad sa card",
              how: "Ang araw na binuksan ang opsyon sa production, sa sariling Stripe account ng restawran."
            },
            {
              value: "24 · 176",
              label: "Mga edge function at database migration",
              how: "Binilang sa repository noong 27 Nobyembre 2026."
            },
            {
              value: "458 + 141",
              label: "Mga test file, dagdag ang mga SQL test script",
              how: "357 unit spec, 63 Playwright spec at 38 test ng function. Tinitingnan ng mga SQL script ang mga policy at pribilehiyo."
            },
            {
              value: "30 s",
              label: "Pinakamatagal na hintay bago makita ng kusina ang order kapag walang realtime",
              how: "Ang pagitan ng reload na tumatakbo anuman ang lagay ng koneksyon."
            },
            {
              value: "1,200+",
              label: "Commit sa loob ng limang buwan, sa team na dalawa",
              how: "Git history ng main branch, na may 170+ na na-merge na pull request. Aktibidad ang sinusukat nito, hindi kalidad."
            },
            {
              value: "≈ 90%",
              label: "Mas mababang bayarin kada order kumpara sa mga delivery platform",
              how: "Projection mula sa savings simulator ng produkto, hindi sukat sa production."
            }
          ],
          limits: [
            "Isang restawran ang nasa production. Nasusubok ang disenyong pang-maraming restawran ng mga test at demo instance, hindi pa ng ilang nagbabayad na restawran.",
            "Wala pang CI server: tumatakbo ang mga test, ang mga end-to-end na bantay at ang migration gate sa makina ng developer at sa oras ng build.",
            "Isang restawran lang kada configuration ang kaya ng direct mode ng Stripe.",
            "Masyado pang bago ang launch para sa resulta ng negosyo: wala pang dami ng order na karapat-dapat ilathala."
          ],
          next: [
            "Bumalik sa Stripe Connect kapag rehistrado na ang kumpanya; nakahanda na ang code.",
            "Buksan ang platform sa ikalawang restawran."
          ]
        }
      },
    },
  },
};
