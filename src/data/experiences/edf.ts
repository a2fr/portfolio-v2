import type { Experience } from "./types";

export const edf: Experience = {
  slug: "n7-consulting-edf",
  title: "Mission EDF",
  stack: ["Python", "Linux", "Asterisk", "Modbus", "MQTT", "DTMF", "openpyxl"],
  links: [],
  accent: "#ff7a3d",
  copy: {
    fr: {
      tagline: "Automatiser les tests de systèmes d'alarme industriels, via Modbus, MQTT et la téléphonie.",
      facts: [
        ["Rôle", "Développeur Python"],
        ["Période", "Oct. 2024 – mars 2025"],
        ["Cadre", "N7 Consulting, mission pour EDF"],
      ],
      sections: [
        {
          title: "Ce que j'ai fait",
          lines: [
            "Automatisation en Python sous Linux des tests d'une trentaine d'alarmes d'un système industriel, déclenchées via Modbus et MQTT.",
            "Automatisation des appels téléphoniques et de l'envoi de codes DTMF : suppression d'une procédure manuelle supervisée de 15 à 20 min par alarme.",
            "Mission menée seul et entièrement à distance depuis le Canada, avec des points réguliers avec l'équipe EDF de Toulouse.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "Une application Python qu'un opérateur lance une fois. Elle enchaîne ensuite les scénarios d'alarme sur le véritable équipement de notification, répond aux appels téléphoniques que cet équipement passe, et écrit ce qu'elle a observé dans les classeurs d'EDF. J'étais le seul développeur.",
          layers: [
            {
              title: "Entrées",
              nodes: [
                {
                  name: "Classeurs Excel d'EDF",
                  note: "Codes d'alarme, définition des scénarios, protocole de chaque alarme et résultats attendus."
                },
                {
                  name: "Paramètres d'exécution",
                  note: "Configurables : ils décident des scénarios à lancer."
                }
              ],
              flow: "Lus avec openpyxl"
            },
            {
              title: "Application Python",
              nodes: [
                {
                  name: "Point d'entrée",
                  note: "Déroule chaque scénario dans l'ordre : activation, appel téléphonique, récupération du résultat, fin du scénario, rapport."
                },
                {
                  name: "Scripts de protocole",
                  note: "MQTT ou Modbus, selon l'alarme : la déclencher, lire ses résultats, terminer le scénario."
                },
                {
                  name: "Scripts de téléphonie",
                  note: "Lancés par Asterisk via AGI : s'identifier en DTMF, envoyer les commandes du scénario, raccrocher."
                },
                {
                  name: "Rapport",
                  note: "Écrit les résultats observés dans les cellules prévues des classeurs."
                }
              ],
              flow: "MQTT, Modbus et SIP"
            },
            {
              title: "En dehors de l'application",
              nodes: [
                {
                  name: "Équipement de notification d'alarme",
                  note: "Un équipement industriel physique : il lève l'alarme et passe l'appel téléphonique."
                },
                {
                  name: "Serveur Asterisk",
                  note: "Des terminaux SIP configurés avec PJSIP, et un plan de numérotation qui dirige les appels entrants vers les scripts."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Environnement",
              text: "Une machine virtuelle Linux sous VirtualBox, avec un softphone SIP et des outils de diagnostic de protocoles pour reproduire les échanges et étudier les problèmes d'intégration."
            },
            {
              title: "Livraison",
              text: "Une archive contenant le code source, un guide d'installation et un guide d'utilisation, pour que les équipes d'EDF installent et utilisent l'outil sans mon environnement."
            },
            {
              title: "Confidentialité",
              text: "Il s'agit d'une reconstitution à haut niveau. Elle laisse de côté le code source, la configuration industrielle, les codes d'identification, les adresses réseau et les spécifications d'EDF."
            }
          ]
        },
        decisions: [
          {
            title: "Les classeurs d'EDF comme données de test et comme rapport",
            problem: "Les alarmes, leurs scénarios et leurs résultats attendus étaient déjà décrits dans des classeurs Excel, qui sont aussi les documents de recette d'EDF.",
            options: "Redécrire les scénarios dans un format propre à l'outil, ou lire les classeurs tels quels.",
            choice: "L'application lit dans les classeurs quelles alarmes activer, quel scénario lancer, quel protocole utiliser et avec quels paramètres, puis écrit chaque résultat observé dans sa cellule.",
            cost: "L'outil dépend de la mise en page de ces classeurs."
          },
          {
            title: "Un serveur de téléphonie qui répond à la place d'une personne",
            problem: "Activer une alarme pousse l'équipement à passer un appel téléphonique, et quelqu'un doit s'identifier puis saisir les commandes du scénario.",
            options: "Garder une personne au téléphone pour chaque scénario, ou faire prendre l'appel par un logiciel.",
            choice: "Un serveur Asterisk reçoit l'appel et le confie à des scripts Python via AGI. Ils lisent les métadonnées de l'appel, envoient l'identification DTMF et les commandes du scénario, puis mettent fin à l'appel.",
            cost: "Un serveur de téléphonie à installer et configurer avant de pouvoir lancer quoi que ce soit, et une grande part du débogage s'est jouée entre Python, Asterisk et l'équipement."
          },
          {
            title: "Une interface de protocole par alarme",
            problem: "Les alarmes n'utilisent pas toutes le même protocole : certaines se pilotent en Modbus, d'autres en MQTT.",
            options: "Ne gérer qu'un protocole, ou laisser chaque alarme choisir le sien.",
            choice: "Le protocole indiqué pour chaque alarme dans le classeur sélectionne l'interface, utilisée dans les deux sens : déclencher l'alarme, lire ses résultats et envoyer les commandes qui terminent le scénario.",
            cost: "Deux intégrations à diagnostiquer et à maintenir, chacune avec ses paramètres réseau."
          },
          {
            title: "Automatiser l'exécution, laisser le verdict à EDF",
            problem: "Ce sont des tests de recette de systèmes d'alarme : la décision d'accepter relève d'EDF.",
            options: "Faire comparer les résultats attendus par l'outil et le laisser conclure, ou s'arrêter à l'enregistrement de ce qui a été observé.",
            choice: "L'application déroule les scénarios et enregistre les résultats. La comparaison avec les résultats attendus et la décision restent aux équipes d'EDF.",
            cost: "La chaîne n'est pas automatique de bout en bout : un opérateur la lance et une personne conclut."
          },
          {
            title: "Développer dans une machine virtuelle, livrer avec deux guides",
            problem: "Je travaillais seul et à distance, et EDF devait pouvoir installer et utiliser l'outil sans moi.",
            options: "Remettre le code seul, ou le code avec de quoi reconstruire son environnement.",
            choice: "Un environnement Linux virtualisé pour développer et tester, puis un guide d'installation et un guide d'utilisation couvrant les dépendances, la mise en place d'Asterisk, la configuration, les paramètres d'exécution et la récupération des résultats.",
            cost: "Du temps passé sur l'environnement lui-même : réseau de la machine virtuelle, permissions Linux, dossiers partagés et dépendances Python. L'installation suit un guide, pas un installeur."
          }
        ],
        results: {
          metrics: [
            {
              value: "≈ 30",
              label: "Alarmes dans le périmètre des tests",
              how: "Ordre de grandeur pour la mission."
            },
            {
              value: "15–20 min",
              label: "De procédure manuelle supervisée remplacée, par alarme",
              how: "Une estimation, pas une mesure instrumentée."
            },
            {
              value: "2",
              label: "Protocoles industriels, utilisés dans les deux sens",
              how: "Modbus et MQTT, choisis par alarme d'après les classeurs d'EDF."
            },
            {
              value: "3",
              label: "Livrables",
              how: "Code source, guide d'installation et guide d'utilisation."
            }
          ],
          limits: [
            "Le verdict n'est pas automatisé : les équipes d'EDF comparent les résultats et décident.",
            "Un opérateur lance chaque exécution à la main.",
            "Le code et la configuration sont confidentiels : il n'y a donc ni source ni démonstration à montrer."
          ],
          next: []
        }
      },
    },
    en: {
      tagline: "Automating the tests of industrial alarm systems, over Modbus, MQTT and telephony.",
      facts: [
        ["Role", "Python developer"],
        ["Period", "Oct 2024 – Mar 2025"],
        ["Setting", "N7 Consulting, assignment for EDF"],
      ],
      sections: [
        {
          title: "What I did",
          lines: [
            "Automated, in Python on Linux, the tests of about thirty alarms of an industrial system, triggered over Modbus and MQTT.",
            "Automated the phone calls and the sending of DTMF codes, removing a supervised manual procedure of 15 to 20 minutes per alarm.",
            "Carried out alone and fully remotely from Canada, with regular check-ins with the EDF team in Toulouse.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "A Python application that an operator launches once. It then runs alarm scenarios one after another against the real notification equipment, answers the phone calls that equipment makes, and writes what it observed into EDF's workbooks. I was the only developer.",
          layers: [
            {
              title: "Inputs",
              nodes: [
                {
                  name: "EDF's Excel workbooks",
                  note: "Alarm codes, scenario definitions, the protocol of each alarm and the expected results."
                },
                {
                  name: "Execution parameters",
                  note: "Configurable: they decide which scenarios are run."
                }
              ],
              flow: "Read with openpyxl"
            },
            {
              title: "Python application",
              nodes: [
                {
                  name: "Entry point",
                  note: "Runs each scenario in order: activation, phone call, result retrieval, termination, report."
                },
                {
                  name: "Protocol scripts",
                  note: "MQTT or Modbus, depending on the alarm: trigger it, read its results, end the scenario."
                },
                {
                  name: "Telephony scripts",
                  note: "Run by Asterisk through AGI: identify with DTMF, send the scenario's commands, hang up."
                },
                {
                  name: "Reporting",
                  note: "Writes the observed results into the designated cells of the workbooks."
                }
              ],
              flow: "MQTT, Modbus and SIP"
            },
            {
              title: "Outside the application",
              nodes: [
                {
                  name: "Alarm notification equipment",
                  note: "Physical industrial equipment: it raises the alarm and places the phone call."
                },
                {
                  name: "Asterisk server",
                  note: "SIP endpoints set up with PJSIP, and a dialplan that routes incoming calls to the scripts."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Environment",
              text: "A Linux virtual machine under VirtualBox, with a SIP softphone and protocol diagnostic tools to reproduce the exchanges and investigate integration problems."
            },
            {
              title: "Delivery",
              text: "An archive with the source code, an installation guide and a user guide, so that EDF's staff could install and run the tool without my environment."
            },
            {
              title: "Confidentiality",
              text: "This is a high-level reconstruction. It leaves out the source code, the industrial configuration, the identification codes, the network addresses and EDF's specifications."
            }
          ]
        },
        decisions: [
          {
            title: "EDF's workbooks as the test data and as the report",
            problem: "The alarms, their scenarios and their expected results were already described in Excel workbooks, which are also EDF's acceptance documents.",
            options: "Describe the scenarios again in a format of the tool's own, or read the workbooks as they are.",
            choice: "The application reads from the workbooks which alarms to activate, which scenario to run, which protocol to use and with which parameters, then writes each observed result into its cell.",
            cost: "The tool depends on the layout of those workbooks."
          },
          {
            title: "A telephony server that answers in place of a person",
            problem: "Activating an alarm makes the equipment place a phone call, and someone has to identify themselves and key in the scenario's commands.",
            options: "Keep a person on the phone for every scenario, or have software take the call.",
            choice: "An Asterisk server receives the call and hands it to Python scripts through AGI. They read the call's metadata, send the DTMF identification and the scenario's commands, then end the call.",
            cost: "A telephony server to install and configure before anything runs, and much of the debugging happened between Python, Asterisk and the equipment."
          },
          {
            title: "One protocol interface per alarm",
            problem: "The alarms do not all use the same protocol: some are driven over Modbus, others over MQTT.",
            options: "Handle a single protocol, or let each alarm choose its own.",
            choice: "The protocol given for each alarm in the workbook selects the interface, which is used in both directions: to trigger the alarm, to read its results and to send the commands that end the scenario.",
            cost: "Two integrations to diagnose and keep working, each with its own network parameters."
          },
          {
            title: "Automate the run, leave the verdict to EDF",
            problem: "These are acceptance tests of alarm systems: the decision to accept is EDF's responsibility.",
            options: "Have the tool compare with the expected results and conclude, or stop at recording what was observed.",
            choice: "The application runs the scenarios and records the results. Comparing them with the expected results and deciding stays with EDF's staff.",
            cost: "The chain is not automatic from end to end: an operator launches it and a person concludes."
          },
          {
            title: "Build in a virtual machine, deliver with two guides",
            problem: "I worked alone and remotely, and EDF had to be able to install and run the tool by themselves.",
            options: "Hand over the code alone, or the code with the means to rebuild its environment.",
            choice: "A virtualised Linux environment to develop and test, then an installation guide and a user guide covering the dependencies, the Asterisk setup, the configuration, the execution parameters and how to retrieve the results.",
            cost: "Time spent on the environment itself: the virtual machine's network, Linux permissions, shared folders and Python dependencies. Installation follows a guide, not an installer."
          }
        ],
        results: {
          metrics: [
            {
              value: "≈ 30",
              label: "Alarms in the scope of the tests",
              how: "Order of magnitude for the mission."
            },
            {
              value: "15–20 min",
              label: "Supervised manual procedure replaced, per alarm",
              how: "An estimate, not an instrumented measurement."
            },
            {
              value: "2",
              label: "Industrial protocols, used in both directions",
              how: "Modbus and MQTT, chosen per alarm from EDF's workbooks."
            },
            {
              value: "3",
              label: "Deliverables",
              how: "Source code, installation guide and user guide."
            }
          ],
          limits: [
            "The verdict is not automated: EDF's staff compare the results and decide.",
            "An operator launches each run by hand.",
            "The code and the configuration are confidential, so there is no source or demo to show."
          ],
          next: []
        }
      },
    },
    fil: {
      tagline: "Pag-automate ng mga test ng mga industrial na alarm system, gamit ang Modbus, MQTT at telepono.",
      facts: [
        ["Tungkulin", "Python developer"],
        ["Panahon", "Okt. 2024 – Mar. 2025"],
        ["Konteksto", "N7 Consulting, proyekto para sa EDF"],
      ],
      sections: [
        {
          title: "Ang aking ginawa",
          lines: [
            "In-automate gamit ang Python sa Linux ang mga test ng humigit-kumulang tatlumpung alarm ng isang industrial na system, na pinapagana sa pamamagitan ng Modbus at MQTT.",
            "In-automate ang mga tawag sa telepono at ang pagpapadala ng mga DTMF code: inalis ang isang mano-manong prosesong binabantayan na 15 hanggang 20 minuto kada alarm.",
            "Ginawa nang mag-isa at ganap na remote mula sa Canada, na may regular na pakikipag-usap sa team ng EDF sa Toulouse.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "Isang Python application na isang beses na pinapatakbo ng operator. Pagkatapos, sunod-sunod nitong pinapatakbo ang mga alarm scenario sa totoong notification equipment, sinasagot ang mga tawag sa teleponong ginagawa ng equipment, at isinusulat ang naobserbahan nito sa mga workbook ng EDF. Ako lang ang developer.",
          layers: [
            {
              title: "Mga input",
              nodes: [
                {
                  name: "Mga Excel workbook ng EDF",
                  note: "Mga alarm code, depinisyon ng mga scenario, protocol ng bawat alarm at mga inaasahang resulta."
                },
                {
                  name: "Mga parameter ng pagpapatakbo",
                  note: "Nako-configure: ito ang nagpapasya kung aling mga scenario ang tatakbo."
                }
              ],
              flow: "Binabasa gamit ang openpyxl"
            },
            {
              title: "Python application",
              nodes: [
                {
                  name: "Entry point",
                  note: "Pinapatakbo ang bawat scenario nang sunod-sunod: pag-activate, tawag sa telepono, pagkuha ng resulta, pagtatapos, ulat."
                },
                {
                  name: "Mga script ng protocol",
                  note: "MQTT o Modbus, depende sa alarm: paganahin ito, basahin ang mga resulta nito, tapusin ang scenario."
                },
                {
                  name: "Mga script ng telepono",
                  note: "Pinapatakbo ng Asterisk sa pamamagitan ng AGI: magpakilala gamit ang DTMF, ipadala ang mga utos ng scenario, ibaba ang tawag."
                },
                {
                  name: "Pag-uulat",
                  note: "Isinusulat ang mga naobserbahang resulta sa mga itinakdang cell ng mga workbook."
                }
              ],
              flow: "MQTT, Modbus at SIP"
            },
            {
              title: "Sa labas ng application",
              nodes: [
                {
                  name: "Alarm notification equipment",
                  note: "Pisikal na industrial equipment: ito ang nagpapatunog ng alarm at tumatawag sa telepono."
                },
                {
                  name: "Asterisk server",
                  note: "Mga SIP endpoint na naka-set up gamit ang PJSIP, at dialplan na nagdadala ng mga papasok na tawag sa mga script."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Environment",
              text: "Isang Linux virtual machine sa VirtualBox, na may SIP softphone at mga diagnostic tool ng protocol para ulitin ang mga palitan at suriin ang mga problema sa integration."
            },
            {
              title: "Paghahatid",
              text: "Isang archive na may source code, gabay sa pag-install at gabay sa paggamit, para ma-install at mapatakbo ng staff ng EDF ang tool nang wala ang aking environment."
            },
            {
              title: "Pagiging kumpidensyal",
              text: "Ito ay muling pagbuo sa mataas na antas. Hindi kasama ang source code, ang industrial na configuration, ang mga identification code, ang mga network address at ang mga specification ng EDF."
            }
          ]
        },
        decisions: [
          {
            title: "Ang mga workbook ng EDF bilang test data at bilang ulat",
            problem: "Nakasulat na sa mga Excel workbook ang mga alarm, ang mga scenario at ang mga inaasahang resulta nito, at ito rin ang mga dokumento ng acceptance ng EDF.",
            options: "Isulat muli ang mga scenario sa sariling format ng tool, o basahin ang mga workbook kung ano ang mga ito.",
            choice: "Binabasa ng application mula sa mga workbook kung aling mga alarm ang paganahin, aling scenario ang patakbuhin, aling protocol ang gagamitin at anong mga parameter, saka isinusulat ang bawat naobserbahang resulta sa cell nito.",
            cost: "Nakadepende ang tool sa ayos ng mga workbook na iyon."
          },
          {
            title: "Isang telephony server na sumasagot kapalit ng tao",
            problem: "Kapag pinagana ang isang alarm, tumatawag sa telepono ang equipment, at may kailangang magpakilala at pumindot ng mga utos ng scenario.",
            options: "Maglagay ng tao sa telepono sa bawat scenario, o software ang sumagot sa tawag.",
            choice: "Tinatanggap ng isang Asterisk server ang tawag at ipinapasa ito sa mga Python script sa pamamagitan ng AGI. Binabasa nila ang metadata ng tawag, ipinapadala ang DTMF na pagpapakilala at ang mga utos ng scenario, saka tinatapos ang tawag.",
            cost: "Isang telephony server na kailangang i-install at i-configure bago makapagpatakbo ng anuman, at malaking bahagi ng pag-debug ang nangyari sa pagitan ng Python, Asterisk at ng equipment."
          },
          {
            title: "Isang protocol interface kada alarm",
            problem: "Hindi iisa ang protocol ng lahat ng alarm: ang ilan ay pinapagana sa Modbus, ang iba sa MQTT.",
            options: "Isang protocol lang ang hawakan, o hayaang pumili ang bawat alarm ng sarili nito.",
            choice: "Ang protocol na nakasaad para sa bawat alarm sa workbook ang pumipili ng interface, na ginagamit sa dalawang direksyon: paganahin ang alarm, basahin ang mga resulta nito at ipadala ang mga utos na nagtatapos sa scenario.",
            cost: "Dalawang integration na kailangang suriin at panatilihing gumagana, bawat isa ay may sariling mga network parameter."
          },
          {
            title: "I-automate ang pagpapatakbo, iwan sa EDF ang hatol",
            problem: "Mga acceptance test ito ng mga alarm system: responsibilidad ng EDF ang pasyang tanggapin.",
            options: "Ipakumpara sa tool ang mga inaasahang resulta at hayaan itong magpasya, o huminto sa pagtatala ng naobserbahan.",
            choice: "Pinapatakbo ng application ang mga scenario at itinatala ang mga resulta. Nananatili sa staff ng EDF ang pagkukumpara sa mga inaasahang resulta at ang pagpapasya.",
            cost: "Hindi awtomatiko ang buong proseso: operator ang nagpapatakbo at tao ang nagpapasya."
          },
          {
            title: "Bumuo sa isang virtual machine, maghatid na may dalawang gabay",
            problem: "Mag-isa at remote akong nagtrabaho, at kailangang kayang i-install at patakbuhin ng EDF ang tool nang sila lang.",
            options: "Ibigay ang code lang, o ang code kasama ang paraan para buuin muli ang environment nito.",
            choice: "Isang virtualized na Linux environment para sa pagbuo at pag-test, saka gabay sa pag-install at gabay sa paggamit na sumasaklaw sa mga dependency, sa pag-set up ng Asterisk, sa configuration, sa mga parameter ng pagpapatakbo at sa pagkuha ng mga resulta.",
            cost: "Oras na ginugol sa environment mismo: network ng virtual machine, mga permission sa Linux, mga shared folder at mga dependency ng Python. Sumusunod sa gabay ang pag-install, hindi sa installer."
          }
        ],
        results: {
          metrics: [
            {
              value: "≈ 30",
              label: "Mga alarm na saklaw ng mga test",
              how: "Tinatayang bilang para sa proyekto."
            },
            {
              value: "15–20 min",
              label: "Mano-manong prosesong binabantayan na napalitan, kada alarm",
              how: "Tantiya, hindi sukat na may instrumento."
            },
            {
              value: "2",
              label: "Mga industrial protocol, ginagamit sa dalawang direksyon",
              how: "Modbus at MQTT, pinipili kada alarm mula sa mga workbook ng EDF."
            },
            {
              value: "3",
              label: "Mga inihatid",
              how: "Source code, gabay sa pag-install at gabay sa paggamit."
            }
          ],
          limits: [
            "Hindi awtomatiko ang hatol: ang staff ng EDF ang nagkukumpara ng mga resulta at nagpapasya.",
            "Mano-manong sinisimulan ng operator ang bawat pagpapatakbo.",
            "Kumpidensyal ang code at ang configuration, kaya walang source o demo na maipapakita."
          ],
          next: []
        }
      },
    },
  },
};
