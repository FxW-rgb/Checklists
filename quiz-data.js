'use strict';
/* Bildauswahl und Markierungen; Hinweise aus den Checklisten. */
window.AUDIMAX_QUIZ = [
  {
    "id": "drinks",
    "question": "Sind die Getränke aufgefüllt?",
    "intro": "Bestände und Kühlung prüfen. Den Zusatzkühlschrank nur berücksichtigen, wenn er für die Veranstaltung aufgebaut ist.",
    "scenes": [
      {
        "id": "alea-cooling",
        "label": "Alea-Kühlung",
        "photo": "n30-extra-fridge-stocked",
        "elements": [
          {
            "id": "extra-fridge",
            "label": "Zusatzkühlschrank: aufstellen und befüllen",
            "task": "alea-fridge3",
            "areas": [
              [
                17,
                5,
                66,
                88
              ]
            ]
          }
        ]
      },
      {
        "id": "bar-cooling",
        "label": "Schwarze Bar",
        "photo": "n30-black-fridge-stocked",
        "elements": [
          {
            "id": "fridge-stock",
            "label": "Kühlschrankbestand prüfen und auffüllen",
            "task": "drinks-presale-refill",
            "areas": [
              [
                20,
                5,
                68,
                64
              ]
            ]
          }
        ]
      },
      {
        "id": "pause-supply",
        "label": "Pausennachschub",
        "photo": "n30-drink-refill",
        "elements": [
          {
            "id": "supply",
            "label": "Nachschub für die Pause bereitstellen",
            "task": "drinks-pause-supply",
            "areas": [
              [
                35,
                27,
                48,
                65
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "alea",
    "question": "Ist die Alea verkaufsbereit?",
    "intro": "Die markierten Bereiche zeigen die wichtigsten Stationen. Für die vollständige Vorbereitung bleibt die Checkliste maßgeblich.",
    "scenes": [
      {
        "id": "alea-overview",
        "label": "Übersicht",
        "photo": "n30-alea-overview",
        "elements": [
          {
            "id": "alea-registers",
            "label": "Kassenstationen mit Tablet und Snackbox",
            "task": "alea-register-stations",
            "areas": [
              [
                28,
                48,
                18,
                9
              ],
              [
                63,
                49,
                17,
                9
              ]
            ],
            "related": [
              "alea-collect-drawers"
            ]
          },
          {
            "id": "alea-display",
            "label": "Getränkedisplay auf der Vitrine",
            "task": "alea-snack-display",
            "areas": [
              [
                46,
                44,
                15,
                7
              ]
            ],
            "infoIndices": [
              2
            ]
          },
          {
            "id": "alea-food",
            "label": "Snackvitrine und Beleuchtung",
            "task": "alea-snack-display",
            "areas": [
              [
                46,
                50,
                18,
                12
              ]
            ],
            "infoIndices": [
              0,
              1
            ]
          },
          {
            "id": "alea-coffee",
            "label": "Kaffeestation für Gäste",
            "task": "alea-coffee-guests",
            "areas": [
              [
                7,
                47,
                12,
                9
              ]
            ]
          },
          {
            "id": "alea-prices",
            "label": "Preisschilder an der richtigen Position",
            "task": "alea-prices",
            "areas": [
              [
                35,
                34,
                12,
                10
              ],
              [
                60,
                35,
                11,
                10
              ]
            ]
          }
        ]
      },
      {
        "id": "alea-staff",
        "label": "Kassenplatz",
        "photo": "n30-alea-register-1",
        "elements": [
          {
            "id": "staff-ipad",
            "label": "Tablet und Kassenlade zuordnen",
            "task": "alea-stations-devices",
            "areas": [
              [
                61,
                28,
                16,
                21
              ],
              [
                45,
                60,
                28,
                13
              ]
            ],
            "related": [
              "alea-collect-drawers"
            ]
          },
          {
            "id": "staff-snacks",
            "label": "Snackbox bereitstellen",
            "task": "alea-stations-snacks",
            "areas": [
              [
                10,
                32,
                24,
                20
              ]
            ]
          },
          {
            "id": "staff-tools",
            "label": "Flaschenöffner und Arbeitsmittel",
            "task": "alea-stations-tools",
            "areas": [
              [
                77,
                74,
                10,
                11
              ]
            ]
          }
        ]
      },
      {
        "id": "alea-vitrine",
        "label": "Vitrine",
        "photo": "n30-alea-showcase",
        "elements": [
          {
            "id": "vitrine-drinks",
            "label": "Von jedem Getränk eine Flasche präsentieren",
            "task": "alea-snack-display",
            "areas": [
              [
                28,
                26,
                44,
                20
              ]
            ],
            "infoIndices": [
              2
            ]
          },
          {
            "id": "vitrine-food",
            "label": "Baguettes und Cookies bereitstellen",
            "task": "alea-snack-display",
            "areas": [
              [
                19,
                46,
                63,
                43
              ]
            ],
            "infoIndices": [
              0,
              1
            ]
          },
          {
            "id": "vitrine-pretzels",
            "label": "Brezen aufbacken und bereitstellen",
            "task": "alea-bake-pretzels",
            "areas": [
              [
                23,
                8,
                19,
                34
              ],
              [
                65,
                10,
                18,
                32
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "black",
    "question": "Ist die schwarze Bar verkaufsbereit?",
    "intro": "Die benötigten Elemente und Kassen richten sich nach Gästeaufkommen und Einsatzplanung.",
    "scenes": [
      {
        "id": "black-front",
        "label": "Gästeansicht",
        "photo": "n30-black-front",
        "elements": [
          {
            "id": "black-elements",
            "label": "Barelemente aufbauen und anschließen",
            "task": "black-elements-ready",
            "areas": [
              [
                31,
                56,
                39,
                32
              ]
            ],
            "listNotes": true
          },
          {
            "id": "black-display",
            "label": "Getränkedisplay bereitstellen",
            "task": "black-display",
            "areas": [
              [
                42,
                34,
                18,
                8
              ]
            ]
          },
          {
            "id": "black-station",
            "label": "Kasse, Snackbox und Arbeitsmittel",
            "task": "black-register-stations",
            "areas": [
              [
                34,
                46,
                30,
                12
              ]
            ],
            "related": [
              "alea-collect-drawers"
            ]
          },
          {
            "id": "black-pretzels",
            "label": "Brezen aufbacken und bereitstellen",
            "task": "alea-bake-pretzels",
            "areas": [
              [
                61,
                40,
                8,
                16
              ]
            ]
          },
          {
            "id": "black-lamp",
            "label": "Musik und Beleuchtung einstellen",
            "task": "black-music-light",
            "areas": [
              [
                30,
                38,
                8,
                18
              ]
            ]
          }
        ]
      },
      {
        "id": "black-staff",
        "label": "Personalansicht",
        "photo": "n30-black-one-staff",
        "elements": [
          {
            "id": "black-register",
            "label": "Kassenstation vollständig aufbauen",
            "task": "black-register-stations",
            "areas": [
              [
                65,
                27,
                31,
                39
              ]
            ],
            "related": [
              "alea-collect-drawers"
            ]
          },
          {
            "id": "black-glasses",
            "label": "Sekt- und Weingläser bereithalten",
            "task": "black-wine-station",
            "areas": [
              [
                17,
                38,
                38,
                23
              ]
            ]
          }
        ]
      },
      {
        "id": "black-returns",
        "label": "Leergutrückgabe",
        "photo": "n30-bottle-returns",
        "elements": [
          {
            "id": "returns",
            "label": "Getränkekistenständer mit leeren Kästen",
            "task": "black-seating-returns",
            "areas": [
              [
                48,
                45,
                33,
                50
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "areas",
    "question": "Sind die richtigen Vorbestellungsareale aufgebaut?",
    "intro": "Nur die für diese Veranstaltung freigeschalteten Areale vorbereiten. Die Auswahl steht auf der jeweiligen Bestellseite.",
    "scenes": [
      {
        "id": "stone-area",
        "label": "Steinernes Meer",
        "photo": "n30-stone-atmosphere",
        "elements": [
          {
            "id": "stone-tables",
            "label": "Stehtische im Areal vorbereiten",
            "task": "black-preorder-areas",
            "areas": [
              [
                23,
                48,
                29,
                24
              ],
              [
                68,
                44,
                23,
                16
              ]
            ]
          },
          {
            "id": "stone-table-label",
            "label": "Tischnummer und eingeschaltete Lampe",
            "task": "preorders-table-delivery",
            "areas": [
              [
                82,
                48,
                17,
                28
              ]
            ]
          }
        ]
      },
      {
        "id": "pustet-area",
        "label": "Pustet",
        "photo": "n30-pustet-atmosphere",
        "elements": [
          {
            "id": "pustet-tables",
            "label": "Stehtische mit Nummern und Lampen",
            "task": "black-preorder-areas",
            "areas": [
              [
                13,
                43,
                41,
                24
              ]
            ]
          },
          {
            "id": "pustet-banner",
            "label": "Vorbestellungsaufsteller mit Strahler",
            "task": "black-preorder-areas",
            "areas": [
              [
                47,
                35,
                8,
                19
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "atmosphere",
    "question": "Stimmt die Atmosphäre – Licht und Musik?",
    "intro": "Musik an Alea und schwarzer Bar abstimmen. Auf den Fotos bleiben die tatsächlichen Farben des Veranstaltungslichts erhalten.",
    "scenes": [
      {
        "id": "atmosphere-wide",
        "label": "Zielbild",
        "photo": "n30-stone-atmosphere",
        "elements": [
          {
            "id": "ambient",
            "label": "Catering-Ambientelicht über Kasse 1 steuern",
            "task": "alea-music-light",
            "areas": [
              [
                17,
                13,
                57,
                46
              ]
            ]
          },
          {
            "id": "table-light",
            "label": "Tischlampen und Aufenthaltsbereiche",
            "task": "black-seating-returns",
            "areas": [
              [
                23,
                49,
                52,
                32
              ]
            ]
          }
        ]
      },
      {
        "id": "atmosphere-controls",
        "label": "Lichtsteuerung",
        "photo": "n30-light-controls",
        "elements": [
          {
            "id": "light-controls",
            "label": "Audimax-Beleuchtung an den Aufzügen",
            "task": "black-music-light",
            "areas": [
              [
                22,
                31,
                58,
                50
              ]
            ]
          }
        ]
      },
      {
        "id": "atmosphere-speaker",
        "label": "Lautsprecher",
        "photo": "n30-black-speaker",
        "elements": [
          {
            "id": "speaker",
            "label": "Lautsprecher und synchronisierte Musik",
            "task": "black-music-light",
            "areas": [
              [
                24,
                36,
                46,
                58
              ]
            ]
          }
        ]
      }
    ]
  }
];
