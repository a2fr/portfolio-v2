import type { Experience } from "./types";

export const alten: Experience = {
  slug: "alten-labs",
  title: "Alten Labs",
  stack: ["Godot", "OpenXR", "ROS", "Azure DevOps"],
  links: [],
  accent: "#ffe11a",
  copy: {
    fr: {
      tagline: "Projet de fin d'études : un jumeau numérique interactif des labs d'Alten, à explorer en VR et en réalité mixte.",
      facts: [
        ["Rôle", "Développeur XR"],
        ["Période", "Sept. 2025 – mars 2026"],
        ["Cadre", "Projet de fin d'études (PFE)"],
      ],
      sections: [
        {
          title: "Ce que j'ai fait",
          lines: [
            "Refonte complète du jumeau numérique des bureaux et du laboratoire d'Alten avec Godot et OpenXR, un démonstrateur qui sert à commercialiser cette offre auprès de clients.",
            "Développement de cinq modes adaptés aux performances de l'appareil : 2D, 3D, 3D explorable et interactive, VR (manettes ou suivi des mains) et prototype de réalité mixte avec ancres spatiales.",
            "Modélisation du laboratoire sous Blender, intégration en binôme de capteurs ROS en temps réel, méthode Agile avec Azure DevOps.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "Un projet Godot qui existait avant mon arrivée : un jumeau numérique des locaux d'innovation d'Alten, ouvert de plusieurs façons selon l'appareil. J'ai refait son joueur VR, je l'ai fait fonctionner à mains nues, j'ai harmonisé les modes légers et créé le mode de réalité mixte.",
          layers: [
            {
              title: "Entrée",
              nodes: [
                {
                  name: "Menu principal",
                  note: "Choisit le mode. Si un casque est détecté via OpenXR, il passe directement à la scène VR."
                }
              ],
              flow: "Charge la scène d'un mode"
            },
            {
              title: "Les modes, du plus léger au plus lourd",
              nodes: [
                {
                  name: "Zoom2D",
                  note: "Des photos 360° plaquées dans des sphères, avec des flèches pour passer de salle en salle. Tourne sur n'importe quelle machine."
                },
                {
                  name: "Zoom3D",
                  note: "Le modèle 3D des locaux, avec les mêmes flèches."
                },
                {
                  name: "FreeRoam",
                  note: "Déplacement au clavier et à la souris, portes à ouvrir, objets à utiliser."
                },
                {
                  name: "ZoomVR",
                  note: "Un casque, avec manettes ou à mains nues : une maquette des locaux à toucher, puis on se téléporte dedans."
                },
                {
                  name: "ZoomMR",
                  note: "Réalité mixte : des étiquettes et commandes virtuelles posées sur les locaux réels."
                }
              ],
              flow: "Construits sur les mêmes briques"
            },
            {
              title: "Briques communes",
              nodes: [
                {
                  name: "Joueur VR",
                  note: "Une seule origine XR pour toute la session : caméra, collisions du corps, suivi des mains et manettes."
                },
                {
                  name: "Couche de gestes",
                  note: "Un détecteur de poses de main émet des signaux ; la téléportation, la saisie, la rotation et le retour les écoutent."
                },
                {
                  name: "Modèle du bâtiment",
                  note: "Modélisé sous Blender, exporté en glTF, avec des collisions générées d'après le nom des objets."
                },
                {
                  name: "Widgets capteurs et robots",
                  note: "Des infobulles qui affichent les données d'un capteur ou d'un robot dans le jumeau."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Tester sur le casque",
              text: "Le suivi des mains ne fonctionne pleinement que lorsque l'application tourne sur le Meta Quest lui-même, pas via la liaison PC. Chaque test d'un geste demandait donc de construire un paquet Android et de l'installer sur le casque."
            },
            {
              title: "Une cible mouvante",
              text: "Au début du stage, les locaux ont déménagé, d'un étage à deux. Les photos 360°, le modèle 3D et les zones de téléportation ont tous dû être refaits pour le nouveau site, et le choix de l'étage a été ajouté."
            },
            {
              title: "Équipe",
              text: "Groupe XR du projet 5G XR Lab, démarré par d'anciens stagiaires : point quotidien, revue hebdomadaire des tickets Azure DevOps et démonstration vidéo des avancées chaque vendredi."
            }
          ]
        },
        decisions: [
          {
            title: "Un seul joueur VR conservé pendant toute la session",
            problem: "Chaque fois que le joueur était recréé ou changé entre deux scènes, le suivi des mains perdait la téléportation, la saisie et la rotation. Forcer une réinitialisation par le code n'a jamais fonctionné ; seul le fait de retirer le casque plusieurs minutes les ramenait.",
            options: "Créer le joueur dynamiquement, changer de joueur entre les scènes, mettre un joueur dans chaque scène, ou en garder un seul en vie.",
            choice: "Le nœud du menu porte le joueur en permanence. Changer de niveau ajoute la nouvelle scène comme enfant, libère l'ancienne, place le joueur au point d'apparition de la scène et ajuste les masques de collision.",
            cost: "Toutes les scènes sont accrochées au nœud du menu, et la cause profonde n'a jamais été trouvée : c'est un contournement qui tient, pas une correction."
          },
          {
            title: "La téléportation et une rotation lente, contre le cybermalaise",
            problem: "Se déplacer en continu en VR rend beaucoup de gens malades, et la téléportation existante ne marchait qu'avec les manettes.",
            options: "Marche continue ou téléportation ; pour tourner, par paliers ou en rotation continue.",
            choice: "La téléportation, adaptée au suivi des mains : pointer du doigt trace un arc et un marqueur d'arrivée, et relâcher le geste téléporte en conservant l'orientation de l'utilisateur. Un pouce levé, à gauche ou à droite, le fait tourner lentement et en continu.",
            cost: "Moins réaliste que la marche. Les choix de confort viennent de mes propres tests sur le casque, pas d'une étude utilisateur."
          },
          {
            title: "Peu de gestes, et un garde-fou contre les contacts involontaires",
            problem: "À mains nues, le doigt qui manipule la maquette du bâtiment déclenche aussi ses zones de téléportation.",
            options: "Désactiver le bout du doigt pendant une saisie, ou ajouter une commande explicite d'activation.",
            choice: "Désactiver le bout du doigt est venu d'abord, mais il se déclenchait parfois avant d'être désactivé. Je l'ai remplacé par un panneau : garder la main à proximité remplit une barre de progression, puis active ou désactive les zones avec un son. Le geste de pointer est réutilisé pour les portes et la téléportation, ce qui fait moins à apprendre.",
            cost: "Une étape de plus avant de se téléporter, et des gestes qu'il faut enseigner : un signe pour activer la saisie à distance, un signe de paix pour revenir à la maquette."
          },
          {
            title: "Des ancres spatiales pour la réalité mixte",
            problem: "Les objets virtuels doivent se poser sur le matériel réel, mais l'origine du monde virtuel change à chaque session du casque.",
            options: "Des codes QR dans chaque salle, placer les objets à la main dans l'éditeur, enregistrer leurs positions dans un fichier sur le casque, ou les ancres spatiales d'OpenXR.",
            choice: "Les codes QR demandaient d'en installer et d'en entretenir un par salle, et les deux autres approches dérivaient d'une session à l'autre. Avec les ancres, une calibration enregistre la direction du regard, une prévisualisation laisse les objets suivre l'orientation de l'utilisateur, et la validation les fige. Le visuel de chaque ancre est créé d'après le nom de son nœud dans l'éditeur.",
            cost: "Un prototype : l'utilisateur recalibre à chaque session, depuis la même position physique."
          },
          {
            title: "Un seul code de navigation pour les modes 2D et 3D",
            problem: "Les zones de téléportation et les flèches avaient été écrites deux fois, différemment, par des stagiaires différents. En 3D, les zones cliquables ne correspondaient pas à ce qui était dessiné, et l'utilisateur regardait du mauvais côté après un déplacement.",
            options: "Corriger chaque mode séparément, ou ramener les deux sur un même modèle.",
            choice: "Une classe pour les salles et une pour les flèches, qui stocke l'orientation à prendre selon la salle d'où vient l'utilisateur. Les deux modes les utilisent, avec la même transition de zoom et de flou.",
            cost: "Réécrire du code qui fonctionnait, pendant que les locaux déménageaient et que tout devait être adapté au nouveau site."
          }
        ],
        results: {
          metrics: [
            {
              value: "5",
              label: "Modes travaillés, des photos 360° à la réalité mixte",
              how: "Rapport de stage, mars 2026. Un sixième mode, la carte de chaleur, n'est pas de moi."
            },
            {
              value: "6",
              label: "Gestes de la main reliés à des actions",
              how: "Pointer, poing, pincement, pouce levé, signe de paix et le signe qui active la saisie à distance."
            },
            {
              value: "1 → 2",
              label: "Étages du jumeau après le déménagement dans les nouveaux locaux",
              how: "Le quatrième étage est celui que j'ai modélisé sous Blender, en reprenant le travail d'un consultant."
            },
            {
              value: "4",
              label: "Approches essayées pour aligner le virtuel et le réel",
              how: "Codes QR, placement manuel, positions enregistrées, puis ancres spatiales, celle qui a été retenue."
            }
          ],
          limits: [
            "Ni la fréquence d'images ni le confort n'ont été mesurés : les choix reposent sur mes propres tests sur le casque.",
            "Les fenêtres que j'ai modélisées s'affichaient opaques dans Godot, et j'ai été réaffecté au développement avant de résoudre le problème.",
            "L'affichage des personnes présentes sur site et des données de capteurs en direct dans le jumeau n'était pas terminé à mon départ.",
            "Le code appartient à Alten et n'est pas public : il n'y a donc pas de démonstration à lier."
          ],
          next: [
            "La présence des personnes en temps réel et les données de capteurs en direct, les prochaines étapes du projet lui-même.",
            "Les performances sur des appareils aux ressources limitées."
          ]
        }
      },
    },
    en: {
      tagline: "Final-year project: an interactive digital twin of Alten's labs, to explore in VR and mixed reality.",
      facts: [
        ["Role", "XR developer"],
        ["Period", "Sept 2025 – Mar 2026"],
        ["Setting", "Final-year engineering project"],
      ],
      sections: [
        {
          title: "What I did",
          lines: [
            "Rebuilt from scratch the digital twin of Alten's offices and laboratory with Godot and OpenXR, a demonstrator used to sell this offer to clients.",
            "Built five modes matched to the device's performance: 2D, 3D, explorable and interactive 3D, VR (controllers or hand tracking) and a mixed-reality prototype with spatial anchors.",
            "Modelled the laboratory in Blender, integrated real-time ROS sensors as a pair, and worked in Agile with Azure DevOps.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "A Godot project that existed before I arrived: one digital twin of Alten's innovation offices, opened in several ways depending on the device. I rebuilt its VR player, made it work with bare hands, brought the lighter modes into line and created the mixed-reality mode.",
          layers: [
            {
              title: "Entry",
              nodes: [
                {
                  name: "Main menu",
                  note: "Picks the mode. If a headset is detected through OpenXR, it goes straight to the VR scene."
                }
              ],
              flow: "Loads the scene of one mode"
            },
            {
              title: "Modes, lightest to heaviest",
              nodes: [
                {
                  name: "Zoom2D",
                  note: "360° photos mapped inside spheres, with arrows to go from room to room. Runs on any machine."
                },
                {
                  name: "Zoom3D",
                  note: "The 3D model of the offices, with the same arrows."
                },
                {
                  name: "FreeRoam",
                  note: "Walking with keyboard and mouse, opening doors, using objects."
                },
                {
                  name: "ZoomVR",
                  note: "A headset, with controllers or bare hands: a miniature of the offices to touch, then teleport inside."
                },
                {
                  name: "ZoomMR",
                  note: "Mixed reality: virtual labels and controls placed over the real offices."
                }
              ],
              flow: "Built on the same parts"
            },
            {
              title: "Shared parts",
              nodes: [
                {
                  name: "VR player",
                  note: "One XR origin for the whole session: camera, body collisions, hand trackers and controllers."
                },
                {
                  name: "Gesture layer",
                  note: "A hand-pose detector emits signals; teleporting, grabbing, turning and going back listen to them."
                },
                {
                  name: "Building model",
                  note: "Modelled in Blender, exported as glTF, with collisions generated from the objects' names."
                },
                {
                  name: "Sensor and robot widgets",
                  note: "Tooltips showing the data of a sensor or a robot inside the twin."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Testing on the headset",
              text: "Hand tracking only works fully when the app runs on the Meta Quest itself, not through the PC link. Every test of a gesture therefore meant building an Android package and installing it on the headset."
            },
            {
              title: "A moving target",
              text: "Early in the internship the offices moved, from one floor to two. The 360° photos, the 3D model and the teleport zones all had to be redone for the new site, and choosing a floor was added."
            },
            {
              title: "Team",
              text: "XR group of the 5G XR Lab project, started by earlier interns: daily stand-up, weekly review of the Azure DevOps tickets, and a video demo of the week's progress every Friday."
            }
          ]
        },
        decisions: [
          {
            title: "One VR player kept for the whole session",
            problem: "Each time the player was recreated or swapped between scenes, hand tracking lost teleporting, grabbing and turning. Forcing a reset in code never worked; only taking the headset off for several minutes brought them back.",
            options: "Create the player dynamically, swap players between scenes, put one player in each scene, or keep a single one alive.",
            choice: "The menu node holds the player permanently. Changing level adds the new scene as a child, frees the old one, moves the player to the scene's spawn point and adjusts the collision masks.",
            cost: "Every scene hangs under the menu node, and the root cause was never found: this is a workaround that holds, not a fix."
          },
          {
            title: "Teleporting and a slow turn, against motion sickness",
            problem: "Moving continuously in VR makes many people sick, and the existing teleport only worked with controllers.",
            options: "Continuous walking or teleporting; for turning, steps or a continuous rotation.",
            choice: "Teleporting, adapted to hand tracking: pointing draws an arc and a landing marker, and releasing the gesture teleports while keeping the user's orientation. A thumbs-up, left or right, turns the user slowly and continuously.",
            cost: "Less realistic than walking. The comfort choices come from my own tests on the headset, not from a user study."
          },
          {
            title: "Few gestures, and a guard against accidental touches",
            problem: "With bare hands, the finger that handles the miniature building also triggers its teleport zones.",
            options: "Switch the fingertip off during a grab, or add an explicit on/off control.",
            choice: "Switching the fingertip off came first, but it sometimes fired before being disabled. I replaced it with a panel: holding a hand near it fills a progress bar, then turns the zones on or off with a sound. Pointing is reused for doors and teleporting, so there is less to learn.",
            cost: "One more step before teleporting, and gestures that have to be taught: a sign to toggle the distant grab, a peace sign to go back to the miniature."
          },
          {
            title: "Spatial anchors for mixed reality",
            problem: "Virtual objects have to sit on the real equipment, but the virtual world's origin changes with each headset session.",
            options: "QR codes in every room, placing objects by hand in the editor, saving their positions in a file on the headset, or OpenXR spatial anchors.",
            choice: "QR codes meant installing and maintaining one per room, and the two other approaches drifted from one session to the next. With anchors, a calibration records where the user is looking, a preview lets the objects follow the user's heading, and confirming freezes them. Each anchor's visual is created from the name of its node in the editor.",
            cost: "A prototype: the user recalibrates at every session, from the same physical spot."
          },
          {
            title: "One navigation code for the 2D and 3D modes",
            problem: "Teleport zones and arrows had been written twice, differently, by different interns. In 3D the clickable zones did not match what was drawn, and the user faced the wrong way after moving.",
            options: "Patch each mode separately, or bring both onto one model.",
            choice: "A class for the rooms and one for the arrows, which stores the orientation to take depending on the room the user comes from. Both modes use them, with the same zoom-and-blur transition.",
            cost: "Rewriting code that worked, while the offices were moving and everything had to be adapted to the new site."
          }
        ],
        results: {
          metrics: [
            {
              value: "5",
              label: "Modes worked on, from 360° photos to mixed reality",
              how: "Internship report, March 2026. A sixth mode, the heat map, is not my work."
            },
            {
              value: "6",
              label: "Hand gestures wired to actions",
              how: "Point, fist, pinch, thumbs-up, peace sign and the sign that toggles the distant grab."
            },
            {
              value: "1 → 2",
              label: "Floors of the twin after the move to the new offices",
              how: "The fourth floor is the one I modelled in Blender, taking over a consultant's start."
            },
            {
              value: "4",
              label: "Approaches tried to align the virtual and the real",
              how: "QR codes, manual placement, saved positions, then spatial anchors, the one kept."
            }
          ],
          limits: [
            "No frame rate or comfort was measured: the choices rest on my own tests on the headset.",
            "The windows I modelled rendered as opaque in Godot, and I was moved to development work before solving it.",
            "Showing the people present on site and the live sensor data in the twin were not finished when I left.",
            "The code belongs to Alten and is not public, so there is no demo to link."
          ],
          next: [
            "Real-time presence of people and live sensor data, the project's own next steps.",
            "Performance on devices with limited resources."
          ]
        }
      },
    },
    fil: {
      tagline: "Proyekto sa huling taon: isang interactive na digital twin ng mga lab ng Alten, na maaaring galugarin sa VR at mixed reality.",
      facts: [
        ["Tungkulin", "XR developer"],
        ["Panahon", "Set. 2025 – Mar. 2026"],
        ["Konteksto", "Proyekto sa huling taon ng engineering"],
      ],
      sections: [
        {
          title: "Ang aking ginawa",
          lines: [
            "Buong binago ang digital twin ng mga opisina at laboratoryo ng Alten gamit ang Godot at OpenXR, isang demonstrator na ginagamit para ialok ang serbisyong ito sa mga kliyente.",
            "Bumuo ng limang mode na angkop sa kakayahan ng device: 2D, 3D, 3D na maaaring galugarin at interactive, VR (mga controller o hand tracking) at prototype ng mixed reality na may mga spatial anchor.",
            "Minodelo ang laboratoryo sa Blender, isinama nang may kapareha ang mga ROS sensor nang real time, at nagtrabaho sa Agile gamit ang Azure DevOps.",
          ],
        },
      ],
      linkLabels: [],
      caseStudy: {
        architecture: {
          intro: "Isang Godot project na umiiral na bago ako dumating: isang digital twin ng mga opisina ng inobasyon ng Alten, na nabubuksan sa iba't ibang paraan depende sa device. Binuo kong muli ang VR player nito, pinagana ko ito gamit ang mga kamay lang, pinag-isa ko ang mga magagaang mode at ginawa ko ang mixed reality mode.",
          layers: [
            {
              title: "Pasukan",
              nodes: [
                {
                  name: "Main menu",
                  note: "Pumipili ng mode. Kapag may headset na natukoy sa OpenXR, dumidiretso ito sa VR scene."
                }
              ],
              flow: "Nilo-load ang scene ng isang mode"
            },
            {
              title: "Mga mode, mula pinakamagaan hanggang pinakamabigat",
              nodes: [
                {
                  name: "Zoom2D",
                  note: "Mga 360° na litrato sa loob ng mga sphere, may mga arrow para lumipat ng kuwarto. Tumatakbo sa kahit anong makina."
                },
                {
                  name: "Zoom3D",
                  note: "Ang 3D model ng mga opisina, gamit ang parehong mga arrow."
                },
                {
                  name: "FreeRoam",
                  note: "Paglalakad gamit ang keyboard at mouse, pagbukas ng mga pinto, paggamit ng mga bagay."
                },
                {
                  name: "ZoomVR",
                  note: "Headset, may controller o kamay lang: isang miniature ng mga opisina na hinahawakan, saka nagte-teleport sa loob."
                },
                {
                  name: "ZoomMR",
                  note: "Mixed reality: mga virtual na label at control na nakapatong sa totoong mga opisina."
                }
              ],
              flow: "Nakatayo sa parehong mga bahagi"
            },
            {
              title: "Mga bahaging pinagsasaluhan",
              nodes: [
                {
                  name: "VR player",
                  note: "Iisang XR origin sa buong session: camera, collision ng katawan, hand tracker at mga controller."
                },
                {
                  name: "Layer ng mga galaw",
                  note: "Naglalabas ng mga signal ang isang hand-pose detector; nakikinig dito ang teleport, paghawak, pag-ikot at pagbalik."
                },
                {
                  name: "Model ng gusali",
                  note: "Minodelo sa Blender, in-export bilang glTF, na may mga collision na nabubuo mula sa pangalan ng mga object."
                },
                {
                  name: "Mga widget ng sensor at robot",
                  note: "Mga tooltip na nagpapakita ng data ng isang sensor o robot sa loob ng twin."
                }
              ]
            }
          ],
          notes: [
            {
              title: "Pag-test sa headset",
              text: "Ganap lang na gumagana ang hand tracking kapag tumatakbo ang app sa mismong Meta Quest, hindi sa PC link. Kaya bawat test ng isang galaw ay nangangailangan ng pagbuo ng Android package at pag-install nito sa headset."
            },
            {
              title: "Gumagalaw na target",
              text: "Sa simula ng internship, lumipat ang mga opisina, mula isang palapag tungo sa dalawa. Kinailangang gawing muli ang mga 360° na litrato, ang 3D model at ang mga teleport zone para sa bagong site, at idinagdag ang pagpili ng palapag."
            },
            {
              title: "Team",
              text: "XR group ng proyektong 5G XR Lab, na sinimulan ng mga naunang intern: araw-araw na stand-up, lingguhang review ng mga ticket sa Azure DevOps, at video demo ng progreso tuwing Biyernes."
            }
          ]
        },
        decisions: [
          {
            title: "Iisang VR player sa buong session",
            problem: "Tuwing ginagawang muli o pinapalitan ang player sa pagitan ng mga scene, nawawala sa hand tracking ang teleport, paghawak at pag-ikot. Hindi kailanman gumana ang sapilitang pag-reset sa code; bumabalik lang ang mga ito kapag hinubad ang headset nang ilang minuto.",
            options: "Gawin ang player nang dynamic, magpalit ng player sa pagitan ng mga scene, maglagay ng player sa bawat scene, o panatilihing buhay ang iisa.",
            choice: "Hawak ng menu node ang player nang permanente. Sa pagpapalit ng level, idinadagdag ang bagong scene bilang child, inaalis ang luma, inililipat ang player sa spawn point ng scene at inaayos ang mga collision mask.",
            cost: "Nakasabit ang lahat ng scene sa menu node, at hindi kailanman natagpuan ang ugat ng problema: isa itong workaround na tumatagal, hindi pag-aayos."
          },
          {
            title: "Teleport at mabagal na pag-ikot, laban sa motion sickness",
            problem: "Marami ang nahihilo sa tuloy-tuloy na paggalaw sa VR, at sa mga controller lang gumagana ang dating teleport.",
            options: "Tuloy-tuloy na paglalakad o teleport; sa pag-ikot, paisa-isang hakbang o tuloy-tuloy.",
            choice: "Teleport, iniangkop sa hand tracking: gumuguhit ng arko at marka ng babagsakan ang pagturo, at nagte-teleport ang pagbitaw sa galaw habang pinapanatili ang direksyon ng user. Ang thumbs-up, kaliwa o kanan, ay dahan-dahan at tuloy-tuloy na nagpapaikot sa user.",
            cost: "Hindi kasing-realistiko ng paglalakad. Galing ang mga pasya sa ginhawa sa sarili kong mga test sa headset, hindi sa pag-aaral sa mga user."
          },
          {
            title: "Kaunting galaw, at bantay laban sa di-sinasadyang pagdampi",
            problem: "Kapag kamay lang ang gamit, ang daliring humahawak sa miniature ng gusali ay nagpapagana rin ng mga teleport zone nito.",
            options: "I-off ang dulo ng daliri habang may hawak, o magdagdag ng tahasang on/off na control.",
            choice: "Nauna ang pag-off sa dulo ng daliri, pero minsan ay gumagana ito bago ma-disable. Pinalitan ko ito ng panel: kapag inilapit at pinanatili ang kamay, napupuno ang isang progress bar, saka nabubuksan o nasasara ang mga zone na may tunog. Ginagamit muli ang pagturo sa mga pinto at sa teleport, kaya mas kaunti ang kailangang matutunan.",
            cost: "Isang dagdag na hakbang bago mag-teleport, at mga galaw na kailangang ituro: isang senyas para buksan ang paghawak mula sa malayo, isang peace sign para bumalik sa miniature."
          },
          {
            title: "Mga spatial anchor para sa mixed reality",
            problem: "Dapat nakapatong ang mga virtual na bagay sa totoong kagamitan, pero nagbabago ang origin ng virtual na mundo sa bawat session ng headset.",
            options: "Mga QR code sa bawat kuwarto, mano-manong paglalagay ng mga bagay sa editor, pag-save ng mga posisyon sa isang file sa headset, o ang mga spatial anchor ng OpenXR.",
            choice: "Kailangang maglagay at mag-alaga ng isang QR code kada kuwarto, at lumilihis sa bawat session ang dalawa pang paraan. Sa mga anchor, itinatala ng calibration kung saan nakatingin ang user, hinahayaan ng preview na sumunod ang mga bagay sa direksyon ng user, at pinipirmi ang mga ito ng pagkumpirma. Ginagawa ang itsura ng bawat anchor mula sa pangalan ng node nito sa editor.",
            cost: "Isang prototype: nagka-calibrate ulit ang user sa bawat session, mula sa parehong pisikal na puwesto."
          },
          {
            title: "Iisang navigation code para sa 2D at 3D mode",
            problem: "Dalawang beses naisulat ang mga teleport zone at arrow, sa magkaibang paraan, ng magkaibang intern. Sa 3D, hindi tugma ang mga naki-click na zone sa nakaguhit, at mali ang harap ng user pagkatapos lumipat.",
            options: "Ayusin ang bawat mode nang hiwalay, o ilipat ang dalawa sa iisang modelo.",
            choice: "Isang class para sa mga kuwarto at isa para sa mga arrow, na nag-iimbak ng direksyong dapat harapin depende sa kuwartong pinanggalingan ng user. Ginagamit ito ng dalawang mode, na may parehong transition na zoom at blur.",
            cost: "Muling pagsulat ng code na gumagana na, habang lumilipat ang mga opisina at kailangang iangkop ang lahat sa bagong site."
          }
        ],
        results: {
          metrics: [
            {
              value: "5",
              label: "Mga mode na pinagtrabahuhan, mula 360° na litrato hanggang mixed reality",
              how: "Ulat ng internship, Marso 2026. Hindi ko gawa ang ikaanim na mode, ang heat map."
            },
            {
              value: "6",
              label: "Mga galaw ng kamay na ikinabit sa mga aksyon",
              how: "Pagturo, kamao, pinch, thumbs-up, peace sign at ang senyas na nagbubukas ng paghawak mula sa malayo."
            },
            {
              value: "1 → 2",
              label: "Mga palapag ng twin pagkatapos lumipat sa bagong mga opisina",
              how: "Ang ikaapat na palapag ang minodelo ko sa Blender, bilang pagpapatuloy sa sinimulan ng isang consultant."
            },
            {
              value: "4",
              label: "Mga paraang sinubukan para itugma ang virtual sa totoo",
              how: "Mga QR code, mano-manong paglalagay, mga naka-save na posisyon, saka mga spatial anchor, ang napili."
            }
          ],
          limits: [
            "Walang frame rate o ginhawa na sinukat: nakasalalay ang mga pasya sa sarili kong mga test sa headset.",
            "Lumabas na opaque sa Godot ang mga bintanang minodelo ko, at inilipat ako sa development bago ko ito naayos.",
            "Hindi pa tapos nang umalis ako ang pagpapakita ng mga taong nasa site at ng live na data ng mga sensor sa twin.",
            "Pag-aari ng Alten ang code at hindi ito pampubliko, kaya walang demo na mai-link."
          ],
          next: [
            "Real-time na presensya ng mga tao at live na data ng mga sensor, ang mga susunod na hakbang ng proyekto mismo.",
            "Performance sa mga device na limitado ang kakayahan."
          ]
        }
      },
    },
  },
};
