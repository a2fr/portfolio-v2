import type { Experience } from "./types";

export const groupeFd: Experience = {
  slug: "groupe-fd-assurances",
  title: "Groupe FD Assurances",
  stack: ["Electron.js"],
  links: ["https://github.com/a2fr/insurance-file-manager"],
  accent: "#c9a96e",
  copy: {
    fr: {
      tagline: "Semi-automatiser les tâches simples mais chronophages d'un cabinet de courtage en assurances.",
      facts: [
        ["Rôle", "Développeur logiciel"],
        ["Période", "Juin – juil. 2024"],
        ["Cadre", "Stage"],
      ],
      sections: [
        {
          title: "Ce que j'ai fait",
          lines: [
            "Conception d'une application de bureau Electron / Node.js qui numérise la gestion des dossiers clients et des devis : création, nommage, classement et recherche.",
            "Remplacement de la saisie, du renommage et du tri manuels : 10 à 15 min gagnées par dossier.",
          ],
        },
      ],
      linkLabels: ["Code source sur GitHub"],
      caseStudy: {
        architecture: {
          intro: "Une application de bureau Windows réalisée pendant un stage de deux mois dans un cabinet de courtage en assurances. Elle conserve la façon de travailler du cabinet, des dossiers clients et des classeurs Excel, et place une seule interface devant.",
          layers: [
            {
              title: "Interface",
              nodes: [
                {
                  name: "34 écrans HTML",
                  note: "Des formulaires par type de client et par produit : auto, habitation, santé, propriétaire non occupant, professionnels."
                }
              ],
              flow: "54 canaux IPC"
            },
            {
              title: "Processus principal Electron",
              nodes: [
                {
                  name: "Parcours",
                  note: "Créer un client, ajouter un contrat, classer des documents, enregistrer un règlement, fusionner deux dossiers clients, résilier un contrat."
                },
                {
                  name: "État de session",
                  note: "Le client courant, le type de contrat et l'étape en cours, conservés d'un écran à l'autre."
                }
              ],
              flow: "Lit et écrit sur le disque local"
            },
            {
              title: "Le stockage existant du cabinet",
              nodes: [
                {
                  name: "Dossiers clients",
                  note: "Un répertoire par client et un par contrat. L'application les crée, les nomme et les classe."
                },
                {
                  name: "Classeur clients",
                  note: "Un fichier Excel avec une feuille pour les particuliers et une pour les professionnels."
                },
                {
                  name: "Classeur des règlements",
                  note: "Un second fichier Excel, avec des feuilles organisées par date."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Taille",
              text: "Environ 1 500 lignes de JavaScript dans le processus principal. Le code source est public ; il ne contient aucune donnée client."
            }
          ]
        },
        decisions: [
          {
            title: "Garder les dossiers et Excel comme stockage",
            problem: "Les informations clients du cabinet vivaient déjà dans des dossiers et des tableurs que l'équipe ouvrait à la main tous les jours.",
            options: "Tout déplacer dans une base de données et importer l'existant, ou construire sur les fichiers là où ils sont.",
            choice: "L'application lit et écrit directement les classeurs et laisse les documents dans les dossiers. Tout reste ouvrable sans elle.",
            cost: "Pas de transactions ni de protection quand deux personnes écrivent en même temps. Chaque enregistrement réécrit le classeur entier, et une recherche parcourt l'arborescence des dossiers."
          },
          {
            title: "Electron pour un outil de bureau",
            problem: "L'outil devait accéder aux fichiers locaux des ordinateurs Windows du cabinet, avec beaucoup de formulaires à construire en peu de temps.",
            options: "Une application web avec un serveur, une application Windows native, ou Electron.",
            choice: "Electron et Node.js : des formulaires HTML, un accès direct au système de fichiers et aucun serveur à héberger.",
            cost: "Un environnement lourd pour une application de formulaires. Les pages tournent avec l'intégration Node et sans isolation de contexte, ce qui n'est acceptable que parce que l'application ne charge jamais de contenu distant."
          },
          {
            title: "L'état conservé dans le processus principal",
            problem: "Les parcours s'étendent sur plusieurs écrans, qui doivent tous connaître le client courant et l'étape en cours.",
            options: "Passer l'état de page en page, ou le garder à un seul endroit.",
            choice: "Des variables dans le processus principal, lues et modifiées par des événements IPC.",
            cost: "Un fichier de 1 500 lignes avec une vingtaine d'indicateurs, aucun test automatisé, et les chemins des dossiers et des classeurs écrits dans le code."
          }
        ],
        results: {
          metrics: [
            {
              value: "10–15 min",
              label: "Gagnées par dossier client",
              how: "Une estimation par rapport à la procédure manuelle, pas une mesure instrumentée."
            },
            {
              value: "34 · 54",
              label: "Écrans et canaux IPC",
              how: "Comptés dans le dépôt public."
            },
            {
              value: "6",
              label: "Parcours couverts",
              how: "Clients, contrats, documents, règlements, fusion de dossiers et résiliations."
            }
          ],
          limits: [
            "Il n'y a aucun test automatisé.",
            "Les chemins sont propres à l'environnement Windows du cabinet et doivent être changés dans le code pour tourner ailleurs.",
            "C'est un outil mono-utilisateur : rien ne protège un classeur écrit par deux personnes à la fois."
          ],
          next: []
        }
      },
    },
    en: {
      tagline: "Semi-automating the simple but time-consuming tasks of an insurance brokerage.",
      facts: [
        ["Role", "Software developer"],
        ["Period", "Jun – Jul 2024"],
        ["Setting", "Internship"],
      ],
      sections: [
        {
          title: "What I did",
          lines: [
            "Designed an Electron / Node.js desktop app that digitises the handling of client files and quotes: creation, naming, filing and search.",
            "Replaced manual entry, renaming and sorting: 10 to 15 minutes saved per file.",
          ],
        },
      ],
      linkLabels: ["Source code on GitHub"],
      caseStudy: {
        architecture: {
          intro: "A Windows desktop app built during a two-month internship at an insurance brokerage. It keeps the firm's way of working, client folders and Excel workbooks, and puts a single interface in front of it.",
          layers: [
            {
              title: "Interface",
              nodes: [
                {
                  name: "34 HTML screens",
                  note: "Forms by client type and by product: car, home, health, landlord, professional."
                }
              ],
              flow: "54 IPC channels"
            },
            {
              title: "Electron main process",
              nodes: [
                {
                  name: "Workflows",
                  note: "Create a client, add a contract, file documents, record a payment, merge two client folders, cancel a contract."
                },
                {
                  name: "Session state",
                  note: "The current client, the contract type and the step in progress, kept between screens."
                }
              ],
              flow: "Reads and writes on the local disk"
            },
            {
              title: "The firm's existing storage",
              nodes: [
                {
                  name: "Client folders",
                  note: "One directory per client and one per contract. The app creates, names and files them."
                },
                {
                  name: "Client workbook",
                  note: "An Excel file with a sheet for individuals and one for professionals."
                },
                {
                  name: "Payments workbook",
                  note: "A second Excel file, with sheets organised by date."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Scale",
              text: "About 1,500 lines of JavaScript in the main process. The source is public; it contains no client data."
            }
          ]
        },
        decisions: [
          {
            title: "Keep folders and Excel as the data store",
            problem: "The firm's client information already lived in folders and spreadsheets that the staff opened by hand every day.",
            options: "Move everything into a database and import the existing data, or build on the files where they are.",
            choice: "The app reads and writes the workbooks directly and keeps the folders as the home of the documents. Everything can still be opened without it.",
            cost: "No transactions and no protection when two people write at once. Each save rewrites the whole workbook, and a search walks the directory tree."
          },
          {
            title: "Electron for a desktop tool",
            problem: "The tool needed access to local files on the office's Windows computers, and many forms to build in little time.",
            options: "A web app with a server, a native Windows app, or Electron.",
            choice: "Electron and Node.js: HTML forms, direct access to the file system and no server to host.",
            cost: "A heavy runtime for a forms app. The pages run with Node integration and without context isolation, which is only acceptable because the app never loads remote content."
          },
          {
            title: "State kept in the main process",
            problem: "The workflows span several screens, which all need to know the current client and the step in progress.",
            options: "Pass the state from page to page, or keep it in one place.",
            choice: "Variables in the main process, read and changed through IPC events.",
            cost: "One 1,500-line file with around twenty flags, no automated tests, and the paths to the folders and workbooks written in the code."
          }
        ],
        results: {
          metrics: [
            {
              value: "10–15 min",
              label: "Saved per client file",
              how: "An estimate against the manual procedure, not an instrumented measurement."
            },
            {
              value: "34 · 54",
              label: "Screens and IPC channels",
              how: "Counted in the public repository."
            },
            {
              value: "6",
              label: "Workflows covered",
              how: "Clients, contracts, documents, payments, folder merging and cancellations."
            }
          ],
          limits: [
            "There are no automated tests.",
            "The paths are tailored to the firm's Windows environment and must be changed in the code to run elsewhere.",
            "It is a single-user tool: nothing protects a workbook written by two people at once."
          ],
          next: []
        }
      },
    },
    fil: {
      tagline: "Bahagyang pag-automate ng mga simple pero matagal na gawain ng isang insurance brokerage.",
      facts: [
        ["Tungkulin", "Software developer"],
        ["Panahon", "Hun. – Hul. 2024"],
        ["Konteksto", "Internship"],
      ],
      sections: [
        {
          title: "Ang aking ginawa",
          lines: [
            "Dinisenyo ang isang Electron / Node.js desktop app na nagdi-digitize ng pamamahala ng mga file ng kliyente at mga quote: paggawa, pagpapangalan, pag-aayos at paghahanap.",
            "Pinalitan ang mano-manong pag-type, pagpapalit ng pangalan at pag-uuri: 10 hanggang 15 minuto ang natitipid kada file.",
          ],
        },
      ],
      linkLabels: ["Source code sa GitHub"],
      caseStudy: {
        architecture: {
          intro: "Isang Windows desktop app na ginawa sa loob ng dalawang buwang internship sa isang insurance brokerage. Pinapanatili nito ang paraan ng pagtatrabaho ng kumpanya, mga folder ng kliyente at mga Excel workbook, at naglalagay ng iisang interface sa harap nito.",
          layers: [
            {
              title: "Interface",
              nodes: [
                {
                  name: "34 na HTML screen",
                  note: "Mga form ayon sa uri ng kliyente at produkto: sasakyan, bahay, kalusugan, may-ari ng paupahan, propesyonal."
                }
              ],
              flow: "54 na IPC channel"
            },
            {
              title: "Electron main process",
              nodes: [
                {
                  name: "Mga daloy ng trabaho",
                  note: "Gumawa ng kliyente, magdagdag ng kontrata, mag-ayos ng mga dokumento, magtala ng bayad, pagsamahin ang dalawang folder ng kliyente, magkansela ng kontrata."
                },
                {
                  name: "Estado ng session",
                  note: "Ang kasalukuyang kliyente, ang uri ng kontrata at ang kasalukuyang hakbang, na pinapanatili sa pagitan ng mga screen."
                }
              ],
              flow: "Nagbabasa at nagsusulat sa lokal na disk"
            },
            {
              title: "Ang dati nang storage ng kumpanya",
              nodes: [
                {
                  name: "Mga folder ng kliyente",
                  note: "Isang directory kada kliyente at isa kada kontrata. Ang app ang gumagawa, nagpapangalan at nag-aayos ng mga ito."
                },
                {
                  name: "Workbook ng mga kliyente",
                  note: "Isang Excel file na may sheet para sa mga indibidwal at isa para sa mga propesyonal."
                },
                {
                  name: "Workbook ng mga bayad",
                  note: "Ikalawang Excel file, na may mga sheet na nakaayos ayon sa petsa."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Laki",
              text: "Mga 1,500 linya ng JavaScript sa main process. Pampubliko ang source; wala itong data ng kliyente."
            }
          ]
        },
        decisions: [
          {
            title: "Panatilihin ang mga folder at Excel bilang imbakan ng data",
            problem: "Nasa mga folder at spreadsheet na ang impormasyon ng mga kliyente ng kumpanya, na binubuksan nang mano-mano ng staff araw-araw.",
            options: "Ilipat ang lahat sa isang database at i-import ang dati nang data, o bumuo sa ibabaw ng mga file kung nasaan ang mga ito.",
            choice: "Direktang binabasa at sinusulatan ng app ang mga workbook at iniiwan ang mga dokumento sa mga folder. Nabubuksan pa rin ang lahat kahit wala ang app.",
            cost: "Walang transaction at walang proteksyon kapag sabay na nagsusulat ang dalawang tao. Isinusulat muli ng bawat save ang buong workbook, at dinadaanan ng paghahanap ang buong puno ng mga directory."
          },
          {
            title: "Electron para sa isang desktop tool",
            problem: "Kailangan ng tool ng access sa mga lokal na file ng mga Windows computer ng opisina, at maraming form na bubuuin sa maikling panahon.",
            options: "Web app na may server, native na Windows app, o Electron.",
            choice: "Electron at Node.js: mga HTML form, direktang access sa file system at walang server na iho-host.",
            cost: "Mabigat na runtime para sa isang app ng mga form. Tumatakbo ang mga page nang may Node integration at walang context isolation, na katanggap-tanggap lang dahil hindi kailanman naglo-load ang app ng remote na content."
          },
          {
            title: "Estado na nasa main process",
            problem: "Umaabot sa ilang screen ang mga daloy ng trabaho, at kailangang alam ng lahat ang kasalukuyang kliyente at hakbang.",
            options: "Ipasa ang estado mula page tungo sa page, o itago ito sa iisang lugar.",
            choice: "Mga variable sa main process, na binabasa at binabago sa pamamagitan ng mga IPC event.",
            cost: "Isang file na 1,500 linya na may humigit-kumulang dalawampung flag, walang automated test, at nakasulat sa code ang mga path ng mga folder at workbook."
          }
        ],
        results: {
          metrics: [
            {
              value: "10–15 min",
              label: "Natitipid kada file ng kliyente",
              how: "Tantiya kumpara sa mano-manong proseso, hindi sukat na may instrumento."
            },
            {
              value: "34 · 54",
              label: "Mga screen at IPC channel",
              how: "Binilang sa pampublikong repository."
            },
            {
              value: "6",
              label: "Mga daloy ng trabahong saklaw",
              how: "Mga kliyente, kontrata, dokumento, bayad, pagsasama ng folder at pagkansela."
            }
          ],
          limits: [
            "Walang automated test.",
            "Nakaangkop ang mga path sa Windows environment ng kumpanya at kailangang baguhin sa code para tumakbo sa iba.",
            "Pang-isang user ang tool: walang nagpoprotekta sa workbook na sinusulatan ng dalawang tao nang sabay."
          ],
          next: []
        }
      },
    },
  },
};
