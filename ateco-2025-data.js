// Generated from official Istat crosswalk workbooks; see README for source URLs and method.
export const ATECO_LOOKUP_SNAPSHOT = Object.freeze({
  currentClassification: "ATECO 2025",
  correspondenceRelease: "Istat 2026 update, published 2026-07-15",
  coefficientClassification: "ATECO 2007 (Law 190/2014, Annex 4)",
});

export const ATECO_2025_CODES = Object.freeze(
[
  {
    "code": "01.11.00",
    "description": "Coltivazione di cereali, legumi da granella e semi oleosi, escluso il riso",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.11.10",
      "01.11.20",
      "01.11.30",
      "01.11.40"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of cereals, other than rice, leguminous crops and oil seeds"
  },
  {
    "code": "01.12.00",
    "description": "Coltivazione di riso",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.12.00"
    ],
    "descriptionEn": "Growing of rice"
  },
  {
    "code": "01.13.11",
    "description": "Coltivazione di ortaggi e meloni in piena aria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.13.10",
      "01.28.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of vegetables and melons in open fields"
  },
  {
    "code": "01.13.12",
    "description": "Coltivazione di ortaggi e meloni in colture protette fuori suolo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.13.20 P",
      "01.28.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of vegetables and melons in greenhouses as soil-less culture"
  },
  {
    "code": "01.13.13",
    "description": "Coltivazione di ortaggi e meloni in altre colture protette, escluse colture fuori suolo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.13.20 P",
      "01.28.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of vegetables and melons in greenhouses, other than soil-less culture"
  },
  {
    "code": "01.13.20",
    "description": "Coltivazione di radici, incluse barbabietole da zucchero",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.13.10",
      "01.13.20 P",
      "01.13.30",
      "01.19.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of roots, including sugar beet"
  },
  {
    "code": "01.13.30",
    "description": "Coltivazione di tuberi, incluse patate",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.13.40",
      "01.19.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of tubers, including potatoes"
  },
  {
    "code": "01.14.00",
    "description": "Coltivazione di canna da zucchero",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.14.00"
    ],
    "descriptionEn": "Growing of sugar cane"
  },
  {
    "code": "01.15.00",
    "description": "Coltivazione di tabacco",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.15.00"
    ],
    "descriptionEn": "Growing of tobacco"
  },
  {
    "code": "01.16.00",
    "description": "Coltivazione di piante tessili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.16.00"
    ],
    "descriptionEn": "Growing of fibre crops"
  },
  {
    "code": "01.19.11",
    "description": "Coltivazione di fiori in piena aria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.19.10"
    ],
    "descriptionEn": "Growing of flowers in open fields"
  },
  {
    "code": "01.19.12",
    "description": "Coltivazione di fiori in colture protette fuori suolo",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "01.19.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of flowers in greenhouses as soil-less culture"
  },
  {
    "code": "01.19.13",
    "description": "Coltivazione di fiori in altre colture protette, escluse colture fuori suolo",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "01.19.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Growing of flowers in greenhouses, other than soil-less culture"
  },
  {
    "code": "01.19.90",
    "description": "Coltivazione di piante da foraggio e di altre colture agricole non permanenti n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.19.90"
    ],
    "descriptionEn": "Growing of crops for fodder and of other non-perennial crops n.e.c."
  },
  {
    "code": "01.21.00",
    "description": "Coltivazione di uva",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.21.00"
    ],
    "descriptionEn": "Growing of grapes"
  },
  {
    "code": "01.22.00",
    "description": "Coltivazione di frutta di origine tropicale e subtropicale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.22.00"
    ],
    "descriptionEn": "Growing of tropical and subtropical fruits"
  },
  {
    "code": "01.23.00",
    "description": "Coltivazione di agrumi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.23.00"
    ],
    "descriptionEn": "Growing of citrus fruits"
  },
  {
    "code": "01.24.00",
    "description": "Coltivazione di pomacee e frutta a nocciolo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.24.00"
    ],
    "descriptionEn": "Growing of pome fruits and stone fruits"
  },
  {
    "code": "01.25.00",
    "description": "Coltivazione di altri alberi da frutto, frutti di bosco e frutta in guscio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.25.00"
    ],
    "descriptionEn": "Growing of other tree and bush fruits and nuts"
  },
  {
    "code": "01.26.00",
    "description": "Coltivazione di frutti oleosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.26.00"
    ],
    "descriptionEn": "Growing of oleaginous fruits"
  },
  {
    "code": "01.27.00",
    "description": "Coltivazione di piante per la produzione di bevande",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.27.00"
    ],
    "descriptionEn": "Growing of beverage crops"
  },
  {
    "code": "01.28.00",
    "description": "Coltivazione di spezie, piante aromatiche e farmaceutiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.28.00"
    ],
    "descriptionEn": "Growing of spices, aromatic, drug and pharmaceutical crops"
  },
  {
    "code": "01.29.00",
    "description": "Coltivazione di altre colture agricole permanenti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.29.00"
    ],
    "descriptionEn": "Growing of other perennial crops"
  },
  {
    "code": "01.30.00",
    "description": "Riproduzione delle piante",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.30.00"
    ],
    "descriptionEn": "Plant propagation"
  },
  {
    "code": "01.41.00",
    "description": "Allevamento di bovini da latte",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.41.00",
      "01.42.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Raising of dairy cattle"
  },
  {
    "code": "01.42.00",
    "description": "Allevamento di altri bovini e bufalini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.42.00"
    ],
    "descriptionEn": "Raising of other cattle and buffaloes"
  },
  {
    "code": "01.43.00",
    "description": "Allevamento di cavalli e altri equini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.43.00"
    ],
    "descriptionEn": "Raising of horses and other equines"
  },
  {
    "code": "01.44.00",
    "description": "Allevamento di cammelli e camelidi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.44.00"
    ],
    "descriptionEn": "Raising of camels and camelids"
  },
  {
    "code": "01.45.00",
    "description": "Allevamento di ovini e caprini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.45.00"
    ],
    "descriptionEn": "Raising of sheep and goats"
  },
  {
    "code": "01.46.00",
    "description": "Allevamento di suini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.46.00"
    ],
    "descriptionEn": "Raising of swine and pigs"
  },
  {
    "code": "01.47.00",
    "description": "Allevamento di pollame",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.47.00",
      "01.49.90",
      "01.62.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Raising of poultry"
  },
  {
    "code": "01.48.10",
    "description": "Allevamento di conigli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.49.10"
    ],
    "descriptionEn": "Raising of rabbits"
  },
  {
    "code": "01.48.20",
    "description": "Allevamento di altri animali da pelliccia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.49.20"
    ],
    "descriptionEn": "Raising of other fur animals"
  },
  {
    "code": "01.48.30",
    "description": "Apicoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.49.30"
    ],
    "descriptionEn": "Bee-keeping"
  },
  {
    "code": "01.48.40",
    "description": "Bachicoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.49.40"
    ],
    "descriptionEn": "Sericulture"
  },
  {
    "code": "01.48.91",
    "description": "Allevamento di insetti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.49.90"
    ],
    "descriptionEn": "Raising of insects"
  },
  {
    "code": "01.48.99",
    "description": "Allevamento di altri animali vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.49.90",
      "03.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Raising of other various animals n.e.c."
  },
  {
    "code": "01.50.00",
    "description": "Coltivazioni agricole associate all'allevamento di animali: attività mista",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.50.00"
    ],
    "descriptionEn": "Mixed farming"
  },
  {
    "code": "01.61.10",
    "description": "Manutenzione del terreno per mantenerlo in buone condizioni",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.61.00"
    ],
    "descriptionEn": "Maintenance of land keeping it in good condition"
  },
  {
    "code": "01.61.91",
    "description": "Trattamenti fitosanitari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.61.00"
    ],
    "descriptionEn": "Pesticides application"
  },
  {
    "code": "01.61.99",
    "description": "Altre attività di supporto alla produzione vegetale n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.61.00"
    ],
    "descriptionEn": "Other support activities for crop production n.e.c."
  },
  {
    "code": "01.62.01",
    "description": "Attività di maniscalchi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.62.01"
    ],
    "descriptionEn": "Activities of farriers"
  },
  {
    "code": "01.62.09",
    "description": "Altre attività di supporto alla produzione animale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.62.09"
    ],
    "descriptionEn": "Other support activities for animal production"
  },
  {
    "code": "01.63.10",
    "description": "Attività successive alla raccolta",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.16.00",
      "01.63.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Post-harvest crop activities"
  },
  {
    "code": "01.63.20",
    "description": "Lavorazione delle sementi per la semina",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "01.64.01",
      "01.64.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Seed processing for propagation"
  },
  {
    "code": "01.70.00",
    "description": "Caccia, cattura di animali e servizi connessi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "01.70.00"
    ],
    "descriptionEn": "Hunting, trapping and related service activities"
  },
  {
    "code": "02.10.00",
    "description": "Silvicoltura e altre attività forestali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "02.10.00"
    ],
    "descriptionEn": "Silviculture and other forestry activities"
  },
  {
    "code": "02.20.00",
    "description": "Utilizzo di aree forestali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "02.20.00"
    ],
    "descriptionEn": "Logging"
  },
  {
    "code": "02.30.00",
    "description": "Raccolta di prodotti selvatici non legnosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "02.30.00"
    ],
    "descriptionEn": "Gathering of wild growing non-wood products"
  },
  {
    "code": "02.40.00",
    "description": "Servizi di supporto per la silvicoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "02.40.00"
    ],
    "descriptionEn": "Support services to forestry"
  },
  {
    "code": "03.11.00",
    "description": "Pesca marina",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.11.00"
    ],
    "descriptionEn": "Marine fishing"
  },
  {
    "code": "03.12.00",
    "description": "Pesca in acque dolci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.12.00"
    ],
    "descriptionEn": "Freshwater fishing"
  },
  {
    "code": "03.21.01",
    "description": "Coltivazione di alghe marine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.21.00"
    ],
    "descriptionEn": "Marine algae cultivation"
  },
  {
    "code": "03.21.09",
    "description": "Altre attività di acquacoltura marina",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.21.00"
    ],
    "descriptionEn": "Other activities of marine aquaculture"
  },
  {
    "code": "03.22.01",
    "description": "Coltivazione di alghe in acque dolci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.22.00"
    ],
    "descriptionEn": "Freshwater algae cultivation"
  },
  {
    "code": "03.22.09",
    "description": "Altre attività di acquacoltura in acque dolci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "03.22.00"
    ],
    "descriptionEn": "Other activities of freshwater aquaculture"
  },
  {
    "code": "03.30.00",
    "description": "Attività di supporto alla pesca e all'acquacoltura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "03.11.00",
      "03.12.00",
      "03.21.00",
      "03.22.00",
      "33.11.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Support activities for fishing and aquaculture"
  },
  {
    "code": "05.10.00",
    "description": "Estrazione di antracite",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "05.10.00"
    ],
    "descriptionEn": "Mining of hard coal"
  },
  {
    "code": "05.20.00",
    "description": "Estrazione di lignite",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "05.20.00"
    ],
    "descriptionEn": "Mining of lignite"
  },
  {
    "code": "06.10.00",
    "description": "Estrazione di petrolio greggio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "06.10.00"
    ],
    "descriptionEn": "Extraction of crude petroleum"
  },
  {
    "code": "06.20.00",
    "description": "Estrazione di gas naturale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "06.20.00"
    ],
    "descriptionEn": "Extraction of natural gas"
  },
  {
    "code": "07.10.00",
    "description": "Estrazione di minerali metalliferi ferrosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "07.10.00"
    ],
    "descriptionEn": "Mining of iron ores"
  },
  {
    "code": "07.21.00",
    "description": "Estrazione di minerali di uranio e torio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "07.21.00"
    ],
    "descriptionEn": "Mining of uranium and thorium ores"
  },
  {
    "code": "07.29.00",
    "description": "Estrazione di altri minerali metalliferi non ferrosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "07.29.00"
    ],
    "descriptionEn": "Mining of other non-ferrous metal ores"
  },
  {
    "code": "08.11.00",
    "description": "Estrazione di pietre ornamentali, calcare, pietra di gesso, ardesia e altre pietre",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.11.00"
    ],
    "descriptionEn": "Quarrying of ornamental stone, limestone, gypsum, slate and other stone"
  },
  {
    "code": "08.12.00",
    "description": "Estrazione di ghiaia, sabbia, argilla e caolino",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.12.00"
    ],
    "descriptionEn": "Operation of gravel and sand pits and mining of clay and kaolin"
  },
  {
    "code": "08.91.00",
    "description": "Estrazione di minerali per l'industria chimica e per la produzione di fertilizzanti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.91.00"
    ],
    "descriptionEn": "Mining of chemical and fertiliser minerals"
  },
  {
    "code": "08.92.00",
    "description": "Estrazione di torba",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.92.00"
    ],
    "descriptionEn": "Extraction of peat"
  },
  {
    "code": "08.93.01",
    "description": "Estrazione di sale dal sottosuolo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.93.00"
    ],
    "descriptionEn": "Extraction of salt from underground"
  },
  {
    "code": "08.93.02",
    "description": "Salicoltura marina",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.93.00"
    ],
    "descriptionEn": "Marine saliculture"
  },
  {
    "code": "08.93.03",
    "description": "Produzione di sale da salamoia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.93.00"
    ],
    "descriptionEn": "Salt production by evaporation of other saline waters"
  },
  {
    "code": "08.99.01",
    "description": "Estrazione di asfalto e bitume naturale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "08.99.01",
      "08.99.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Mining and quarrying of asphalt and natural bitumen"
  },
  {
    "code": "08.99.09",
    "description": "Altre attività estrattive varie n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "08.99.09"
    ],
    "descriptionEn": "Mining and quarrying of other minerals n.e.c."
  },
  {
    "code": "09.10.00",
    "description": "Attività di supporto all'estrazione di petrolio e gas naturale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "09.10.00"
    ],
    "descriptionEn": "Support activities for petroleum and natural gas extraction"
  },
  {
    "code": "09.90.00",
    "description": "Attività di supporto ad altre attività estrattive",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "09.90.01",
      "09.90.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Support activities for other mining and quarrying"
  },
  {
    "code": "10.11.00",
    "description": "Lavorazione e conservazione di carne, esclusa la carne di volatili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.11.00"
    ],
    "descriptionEn": "Processing and preserving of meat, except of poultry meat"
  },
  {
    "code": "10.12.00",
    "description": "Lavorazione e conservazione di carne di volatili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.12.00"
    ],
    "descriptionEn": "Processing and preserving of poultry meat"
  },
  {
    "code": "10.13.00",
    "description": "Produzione di prodotti a base di carne, inclusi prodotti a base di carne di volatili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.13.00"
    ],
    "descriptionEn": "Production of meat and poultry meat products"
  },
  {
    "code": "10.20.01",
    "description": "Lavorazione di alghe",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.20.00"
    ],
    "descriptionEn": "Processing of seaweed"
  },
  {
    "code": "10.20.09",
    "description": "Altre attività di lavorazione e conservazione di pesce, crostacei e molluschi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.20.00"
    ],
    "descriptionEn": "Other activities of processing and preserving of fish, crustaceans and molluscs"
  },
  {
    "code": "10.31.00",
    "description": "Lavorazione e conservazione di patate",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.31.00"
    ],
    "descriptionEn": "Processing and preserving of potatoes"
  },
  {
    "code": "10.32.00",
    "description": "Produzione di succhi a base di frutta e ortaggi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.32.00"
    ],
    "descriptionEn": "Manufacture of fruit and vegetable juice"
  },
  {
    "code": "10.39.00",
    "description": "Altre attività di lavorazione e conservazione di frutta e ortaggi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.39.00"
    ],
    "descriptionEn": "Other processing and preserving of fruit and vegetables"
  },
  {
    "code": "10.41.10",
    "description": "Produzione di olio di oliva",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.41.10"
    ],
    "descriptionEn": "Manufacture of olive oil"
  },
  {
    "code": "10.41.20",
    "description": "Produzione di altri oli vegetali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.41.20"
    ],
    "descriptionEn": "Manufacture of vegetable oils, other than olive oil"
  },
  {
    "code": "10.41.30",
    "description": "Produzione di oli e grassi animali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.41.30"
    ],
    "descriptionEn": "Manufacture of animal oils and fats"
  },
  {
    "code": "10.42.00",
    "description": "Produzione di margarina e di grassi alimentari simili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.42.00"
    ],
    "descriptionEn": "Manufacture of margarine and similar edible fats"
  },
  {
    "code": "10.51.10",
    "description": "Trattamento igienico del latte",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.51.10"
    ],
    "descriptionEn": "Processing of liquid milk"
  },
  {
    "code": "10.51.20",
    "description": "Produzione di derivati del latte",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.51.20"
    ],
    "descriptionEn": "Manufacture of other dairy products"
  },
  {
    "code": "10.52.00",
    "description": "Produzione di gelati",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.52.00"
    ],
    "descriptionEn": "Manufacture of ice cream and other edible ice"
  },
  {
    "code": "10.61.11",
    "description": "Lavorazione di frumento",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.61.10"
    ],
    "descriptionEn": "Wheat milling"
  },
  {
    "code": "10.61.19",
    "description": "Lavorazione di altri cereali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.61.20",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Grain milling, other that wheat milling"
  },
  {
    "code": "10.61.20",
    "description": "Lavorazione del riso",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.61.30"
    ],
    "descriptionEn": "Rice milling"
  },
  {
    "code": "10.61.90",
    "description": "Lavorazioni di altre granaglie",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.61.40",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of other grain mill products"
  },
  {
    "code": "10.62.00",
    "description": "Produzione di amidi e di prodotti amidacei",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.62.00",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of starches and starch products"
  },
  {
    "code": "10.71.10",
    "description": "Produzione di pane e prodotti di panetteria simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.71.10",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of bread and similar products"
  },
  {
    "code": "10.71.20",
    "description": "Produzione di prodotti di pasticceria freschi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.71.20",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of fresh pastry goods and cakes"
  },
  {
    "code": "10.72.00",
    "description": "Produzione di fette biscottate, biscotti, prodotti di pasticceria conservati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.72.00",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of rusks, biscuits, preserved pastries and cakes"
  },
  {
    "code": "10.73.01",
    "description": "Produzione di prodotti farinacei freschi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.73.00",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of fresh farinaceous products"
  },
  {
    "code": "10.73.02",
    "description": "Produzione di prodotti farinacei conservati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.73.00",
      "10.86.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of preserved farinaceous products"
  },
  {
    "code": "10.81.00",
    "description": "Produzione di zucchero",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.81.00"
    ],
    "descriptionEn": "Manufacture of sugar"
  },
  {
    "code": "10.82.00",
    "description": "Produzione di cacao, cioccolato, caramelle e confetterie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.82.00"
    ],
    "descriptionEn": "Manufacture of cocoa, chocolate and sugar confectionery"
  },
  {
    "code": "10.83.01",
    "description": "Lavorazione di tè e di altri preparati per infusi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.83.02"
    ],
    "descriptionEn": "Processing of tea and other herb infusions"
  },
  {
    "code": "10.83.02",
    "description": "Lavorazione di caffè",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.83.01"
    ],
    "descriptionEn": "Processing of coffee"
  },
  {
    "code": "10.84.00",
    "description": "Produzione di condimenti e spezie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.84.00"
    ],
    "descriptionEn": "Manufacture of condiments and seasonings"
  },
  {
    "code": "10.85.01",
    "description": "Produzione di pasti e piatti preparati a base di carne, inclusi pasti e piatti preparati a base di carne di volatili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.01"
    ],
    "descriptionEn": "Manufacture of prepared meat or poultry meals and dishes"
  },
  {
    "code": "10.85.02",
    "description": "Produzione di pasti e piatti preparati a base di pesce",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.02"
    ],
    "descriptionEn": "Manufacture of prepared fish meals and dishes"
  },
  {
    "code": "10.85.03",
    "description": "Produzione di pasti e piatti preparati a base di ortaggi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.03"
    ],
    "descriptionEn": "Manufacture of prepared vegetable meals and dishes"
  },
  {
    "code": "10.85.04",
    "description": "Produzione di pizza surgelata o altrimenti conservata",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.04"
    ],
    "descriptionEn": "Manufacture of frozen or otherwise preserved pizza"
  },
  {
    "code": "10.85.05",
    "description": "Produzione di pasti e piatti preparati a base di pasta",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.05"
    ],
    "descriptionEn": "Manufacture of prepared pasta meals and dishes"
  },
  {
    "code": "10.85.09",
    "description": "Produzione di altri pasti e piatti preparati",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.85.09"
    ],
    "descriptionEn": "Manufacture of other prepared meals and dishes"
  },
  {
    "code": "10.86.00",
    "description": "Produzione di preparati omogeneizzati e di alimenti dietetici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.86.00"
    ],
    "descriptionEn": "Manufacture of homogenised food preparations and dietetic food"
  },
  {
    "code": "10.89.01",
    "description": "Produzione di integratori alimentari",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.89.09"
    ],
    "descriptionEn": "Manufacture of food supplements"
  },
  {
    "code": "10.89.09",
    "description": "Produzione di altri prodotti alimentari vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.89.01",
      "10.89.09"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of other various food products n.e.c."
  },
  {
    "code": "10.91.00",
    "description": "Produzione di mangimi per l'alimentazione degli animali da allevamento",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.91.00"
    ],
    "descriptionEn": "Manufacture of prepared feeds for farm animals"
  },
  {
    "code": "10.92.00",
    "description": "Produzione di prodotti per l'alimentazione degli animali da compagnia",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "10.92.00"
    ],
    "descriptionEn": "Manufacture of prepared pet foods"
  },
  {
    "code": "11.01.00",
    "description": "Distillazione, rettifica e miscelatura di alcolici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.01.00"
    ],
    "descriptionEn": "Distilling, rectifying and blending of spirits"
  },
  {
    "code": "11.02.10",
    "description": "Produzione di vini, esclusi vini spumanti e altri vini speciali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.02.10"
    ],
    "descriptionEn": "Manufacture of wine of fresh grapes, other than sparkling wine and other special wines"
  },
  {
    "code": "11.02.20",
    "description": "Produzione di vini spumanti e altri vini speciali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.02.20"
    ],
    "descriptionEn": "Manufacture of sparkling wine and other special wines"
  },
  {
    "code": "11.03.00",
    "description": "Produzione di sidro e di altre bevande fermentate a base di frutta",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.03.00"
    ],
    "descriptionEn": "Manufacture of cider and other fermented fruit beverages"
  },
  {
    "code": "11.04.00",
    "description": "Produzione di altre bevande fermentate non distillate",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.04.00"
    ],
    "descriptionEn": "Manufacture of other non-distilled fermented beverages"
  },
  {
    "code": "11.05.00",
    "description": "Produzione di birra",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.05.00"
    ],
    "descriptionEn": "Manufacture of beer"
  },
  {
    "code": "11.06.00",
    "description": "Produzione di malto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.06.00"
    ],
    "descriptionEn": "Manufacture of malt"
  },
  {
    "code": "11.07.01",
    "description": "Produzione di bibite analcoliche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "10.89.09",
      "11.07.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Manufacture of soft drinks"
  },
  {
    "code": "11.07.02",
    "description": "Produzione di acque in bottiglia",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "11.07.00"
    ],
    "descriptionEn": "Manufacture of bottled waters"
  },
  {
    "code": "12.00.00",
    "description": "Produzione di prodotti del tabacco",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "12.00.00"
    ],
    "descriptionEn": "Manufacture of tobacco products"
  },
  {
    "code": "13.10.00",
    "description": "Preparazione e filatura di fibre tessili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.10.00"
    ],
    "descriptionEn": "Preparation and spinning of textile fibres"
  },
  {
    "code": "13.20.00",
    "description": "Tessitura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.20.00"
    ],
    "descriptionEn": "Weaving of textiles"
  },
  {
    "code": "13.30.00",
    "description": "Finissaggio dei tessili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.30.00",
      "18.12.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Finishing of textiles"
  },
  {
    "code": "13.91.00",
    "description": "Fabbricazione di tessuti a maglia e all'uncinetto",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.91.00"
    ],
    "descriptionEn": "Manufacture of knitted and crocheted fabrics"
  },
  {
    "code": "13.92.10",
    "description": "Fabbricazione di tessili per la casa",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.92.10"
    ],
    "descriptionEn": "Manufacture of made-up household textiles articles"
  },
  {
    "code": "13.92.20",
    "description": "Fabbricazione di tessili per l'arredo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.92.10",
      "13.92.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of made-up furnishing articles"
  },
  {
    "code": "13.93.00",
    "description": "Fabbricazione di tappeti e moquette",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.93.00"
    ],
    "descriptionEn": "Manufacture of carpets and rugs"
  },
  {
    "code": "13.94.00",
    "description": "Fabbricazione di spago, corde, funi e reti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.94.00"
    ],
    "descriptionEn": "Manufacture of cordage, rope, twine and netting"
  },
  {
    "code": "13.95.00",
    "description": "Fabbricazione di tessuti non-tessuti e di articoli in tessuto non-tessuto",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.95.00"
    ],
    "descriptionEn": "Manufacture of non-wovens and non-woven articles"
  },
  {
    "code": "13.96.00",
    "description": "Fabbricazione di altri tessuti per uso tecnico e industriale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.20.00",
      "13.92.20",
      "13.96.10",
      "13.96.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other technical and industrial textiles"
  },
  {
    "code": "13.99.10",
    "description": "Fabbricazione di ricami, tulle, pizzi e merletti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.99.10",
      "13.99.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of tulles, lace and embroidery"
  },
  {
    "code": "13.99.90",
    "description": "Fabbricazione di feltro e altri prodotti tessili diversi n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "13.99.90"
    ],
    "descriptionEn": "Manufacture of felt and other various textile articles n.e.c."
  },
  {
    "code": "14.10.10",
    "description": "Fabbricazione di articoli di calzetteria a maglia e all'uncinetto",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "14.31.00"
    ],
    "descriptionEn": "Manufacture of knitted and crocheted hosiery"
  },
  {
    "code": "14.10.20",
    "description": "Fabbricazione di maglioni e altri articoli a maglia e all'uncinetto",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "14.13.10",
      "14.14.00",
      "14.19.10",
      "14.39.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of pullovers, cardigans and other knitted and crocheted articles"
  },
  {
    "code": "14.21.10",
    "description": "Fabbricazione in serie di abbigliamento esterno",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "14.13.10",
      "14.14.00",
      "14.19.10",
      "14.19.29"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Mass-manufacture of outerwear"
  },
  {
    "code": "14.21.20",
    "description": "Sartoria e confezione su misura di abbigliamento esterno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "14.13.20"
    ],
    "descriptionEn": "Custom tailoring of outwear"
  },
  {
    "code": "14.22.00",
    "description": "Fabbricazione di biancheria intima",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "14.14.00",
      "14.19.29"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of underwear"
  },
  {
    "code": "14.23.00",
    "description": "Fabbricazione di indumenti da lavoro",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "14.12.00"
    ],
    "descriptionEn": "Manufacture of workwear"
  },
  {
    "code": "14.24.00",
    "description": "Fabbricazione di abbigliamento in pelle e in pelliccia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "14.11.00",
      "14.20.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of leather clothes and fur apparel"
  },
  {
    "code": "14.29.00",
    "description": "Fabbricazione di altri articoli di abbigliamento e accessori n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "14.19.10",
      "14.19.21",
      "14.19.29"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other wearing apparel and accessories n.e.c."
  },
  {
    "code": "15.11.00",
    "description": "Concia, tintura e rifinizione di pelli, cuoi e pellicce",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "15.11.00"
    ],
    "descriptionEn": "Tanning, dressing, dyeing of leather and fur"
  },
  {
    "code": "15.12.00",
    "description": "Fabbricazione di articoli da viaggio, borse, pelletteria e selleria di qualsiasi materiale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "15.12.01",
      "15.12.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of luggage, handbags, saddlery and harness of any material"
  },
  {
    "code": "15.20.10",
    "description": "Fabbricazione di calzature, escluse parti in cuoio per calzature",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "15.20.10",
      "16.29.11",
      "22.19.01",
      "22.29.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of footwear, other than leather parts of footwear"
  },
  {
    "code": "15.20.20",
    "description": "Fabbricazione di parti in cuoio per calzature",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "15.20.20"
    ],
    "descriptionEn": "Manufacture of leather parts of footwear"
  },
  {
    "code": "16.11.00",
    "description": "Taglio e piallatura del legno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.10.00"
    ],
    "descriptionEn": "Sawmilling and planing of wood"
  },
  {
    "code": "16.12.00",
    "description": "Lavorazione e finitura del legno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.10.00"
    ],
    "descriptionEn": "Processing and finishing of wood"
  },
  {
    "code": "16.21.00",
    "description": "Fabbricazione di fogli da impiallacciatura e di pannelli a base di legno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.21.00"
    ],
    "descriptionEn": "Manufacture of veneer sheets and wood-based panels"
  },
  {
    "code": "16.22.00",
    "description": "Fabbricazione di pavimenti di legno con elementi pre-assemblati",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.22.00"
    ],
    "descriptionEn": "Manufacture of assembled parquet floors"
  },
  {
    "code": "16.23.01",
    "description": "Fabbricazione di stand e strutture simili in legno per convegni e fiere",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "16.23.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of wooden stands and similar structures for conventions and trade shows"
  },
  {
    "code": "16.23.09",
    "description": "Fabbricazione di altri prodotti di carpenteria in legno e falegnameria per l'edilizia n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "16.23.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other builders' carpentry and joinery n.e.c."
  },
  {
    "code": "16.24.00",
    "description": "Fabbricazione di imballaggi in legno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.24.00"
    ],
    "descriptionEn": "Manufacture of wooden containers"
  },
  {
    "code": "16.25.00",
    "description": "Fabbricazione di porte e finestre in legno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.23.10"
    ],
    "descriptionEn": "Manufacture of doors and windows of wood"
  },
  {
    "code": "16.26.00",
    "description": "Produzione di combustibili solidi da biomassa vegetale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.29.19"
    ],
    "descriptionEn": "Manufacture of solid fuels from vegetable biomass"
  },
  {
    "code": "16.27.00",
    "description": "Finitura di prodotti in legno",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "16.21.00",
      "16.22.00",
      "16.23.10",
      "16.23.20 P",
      "16.24.00",
      "16.29.11",
      "16.29.12",
      "16.29.19",
      "16.29.40"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Finishing of wooden products"
  },
  {
    "code": "16.28.11",
    "description": "Fabbricazione di cornici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.29.40"
    ],
    "descriptionEn": "Manufacture of frames"
  },
  {
    "code": "16.28.19",
    "description": "Fabbricazione di altri prodotti in legno n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "16.29.11",
      "16.29.12",
      "16.29.19"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other products of wood n.e.c."
  },
  {
    "code": "16.28.20",
    "description": "Fabbricazione di articoli in sughero",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.29.20"
    ],
    "descriptionEn": "Manufacture of articles of cork materials"
  },
  {
    "code": "16.28.30",
    "description": "Fabbricazione di articoli in paglia e materiali da intreccio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "16.29.30"
    ],
    "descriptionEn": "Manufacture of straw and plaiting materials"
  },
  {
    "code": "17.11.00",
    "description": "Fabbricazione di pasta-carta",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.11.00"
    ],
    "descriptionEn": "Manufacture of pulp"
  },
  {
    "code": "17.12.00",
    "description": "Fabbricazione di carta e cartone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.12.00"
    ],
    "descriptionEn": "Manufacture of paper and paperboard"
  },
  {
    "code": "17.21.00",
    "description": "Fabbricazione di carta, cartone ondulato e di imballaggi di carta e cartone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.21.00"
    ],
    "descriptionEn": "Manufacture of corrugated paper, paperboard and containers of paper and paperboard"
  },
  {
    "code": "17.22.00",
    "description": "Fabbricazione di prodotti igienico-sanitari e per uso domestico in carta e ovatta di cellulosa",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.22.00"
    ],
    "descriptionEn": "Manufacture of household and sanitary goods and of toilet requisites"
  },
  {
    "code": "17.23.01",
    "description": "Fabbricazione di prodotti cartotecnici scolastici e commerciali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.23.01"
    ],
    "descriptionEn": "Manufacture of educational and commercial stationery"
  },
  {
    "code": "17.23.09",
    "description": "Fabbricazione di altri prodotti cartotecnici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.23.09"
    ],
    "descriptionEn": "Manufacture of other paper stationery"
  },
  {
    "code": "17.24.00",
    "description": "Fabbricazione di carta da parati",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.24.00"
    ],
    "descriptionEn": "Manufacture of wallpaper"
  },
  {
    "code": "17.25.00",
    "description": "Fabbricazione di altri articoli di carta e cartone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "17.29.00"
    ],
    "descriptionEn": "Manufacture of other articles of paper and paperboard"
  },
  {
    "code": "18.11.00",
    "description": "Stampa di giornali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "18.11.00"
    ],
    "descriptionEn": "Printing of newspapers"
  },
  {
    "code": "18.12.00",
    "description": "Altra stampa",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.30.00",
      "18.12.00",
      "74.20.20",
      "82.19.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Other printing"
  },
  {
    "code": "18.13.00",
    "description": "Lavorazioni preliminari alla stampa e ai media",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "18.13.00"
    ],
    "descriptionEn": "Pre-press and pre-media services"
  },
  {
    "code": "18.14.00",
    "description": "Legatoria e servizi connessi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "18.14.00"
    ],
    "descriptionEn": "Binding and related services"
  },
  {
    "code": "18.20.00",
    "description": "Riproduzione di supporti registrati",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "18.20.00"
    ],
    "descriptionEn": "Reproduction of recorded media"
  },
  {
    "code": "19.10.00",
    "description": "Fabbricazione di prodotti di cokeria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "19.10.01",
      "19.10.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of coke oven products"
  },
  {
    "code": "19.20.10",
    "description": "Raffinazione di petrolio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "19.20.10"
    ],
    "descriptionEn": "Petroleum refining"
  },
  {
    "code": "19.20.20",
    "description": "Fabbricazione di derivati del petrolio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "19.20.20"
    ],
    "descriptionEn": "Manufacture of petroleum derivatives"
  },
  {
    "code": "19.20.30",
    "description": "Miscelazione di gas petroliferi liquefatti (GPL) e loro imbottigliamento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "19.20.30"
    ],
    "descriptionEn": "Blending of LPG (Liquefied Petroleum Gases) and bottling"
  },
  {
    "code": "19.20.40",
    "description": "Fabbricazione di prodotti di base per la copertura stradale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "19.20.40"
    ],
    "descriptionEn": "Manufacture of products for the manufacture of road coverings"
  },
  {
    "code": "19.20.90",
    "description": "Fabbricazione di altri prodotti derivanti dalla raffinazione del petrolio e prodotti da combustibili fossili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "19.20.90"
    ],
    "descriptionEn": "Manufacture of other refined petroleum products and fossil fuel products"
  },
  {
    "code": "20.11.00",
    "description": "Fabbricazione di gas industriali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.11.00"
    ],
    "descriptionEn": "Manufacture of industrial gases"
  },
  {
    "code": "20.12.00",
    "description": "Fabbricazione di coloranti e pigmenti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.12.00"
    ],
    "descriptionEn": "Manufacture of dyes and pigments"
  },
  {
    "code": "20.13.00",
    "description": "Fabbricazione di altri prodotti chimici di base inorganici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "20.13.01",
      "20.13.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other inorganic basic chemicals"
  },
  {
    "code": "20.14.00",
    "description": "Fabbricazione di altri prodotti chimici di base organici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "20.11.00",
      "20.14.01",
      "20.14.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other organic basic chemicals"
  },
  {
    "code": "20.15.00",
    "description": "Fabbricazione di fertilizzanti e composti azotati",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.15.00"
    ],
    "descriptionEn": "Manufacture of fertilisers and nitrogen compounds"
  },
  {
    "code": "20.16.00",
    "description": "Fabbricazione di materie plastiche in forme primarie",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "20.16.00",
      "38.32.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of plastics in primary forms"
  },
  {
    "code": "20.17.00",
    "description": "Fabbricazione di gomma sintetica in forme primarie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.17.00"
    ],
    "descriptionEn": "Manufacture of synthetic rubber in primary forms"
  },
  {
    "code": "20.20.00",
    "description": "Fabbricazione di fitofarmaci, disinfettanti e altri prodotti chimici per l'agricoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.20.00"
    ],
    "descriptionEn": "Manufacture of pesticides, disinfectants and other agrochemical products"
  },
  {
    "code": "20.30.00",
    "description": "Fabbricazione di pitture, vernici e smalti, inchiostri da stampa e adesivi sintetici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.30.00"
    ],
    "descriptionEn": "Manufacture of paints, varnishes and similar coatings, printing ink and mastics"
  },
  {
    "code": "20.41.10",
    "description": "Fabbricazione di saponi, detergenti e preparazioni tensioattive",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.41.10"
    ],
    "descriptionEn": "Manufacture of soap, detergents and surface-active preparations"
  },
  {
    "code": "20.41.20",
    "description": "Fabbricazione di glicerina e altri prodotti per la pulizia e la lucidatura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.41.20"
    ],
    "descriptionEn": "Manufacture of glycerol and other cleaning and polishing preparations"
  },
  {
    "code": "20.42.00",
    "description": "Fabbricazione di profumi e cosmetici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.42.00"
    ],
    "descriptionEn": "Manufacture of perfume and toilet preparations"
  },
  {
    "code": "20.51.00",
    "description": "Produzione di biocarburanti liquidi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "20.14.09",
      "20.59.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of liquid biofuels"
  },
  {
    "code": "20.59.11",
    "description": "Fabbricazione di fiammiferi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.51.01"
    ],
    "descriptionEn": "Manufacture of matches"
  },
  {
    "code": "20.59.12",
    "description": "Fabbricazione di articoli esplosivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.51.02"
    ],
    "descriptionEn": "Manufacture of explosives"
  },
  {
    "code": "20.59.20",
    "description": "Fabbricazione di colle",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.52.00"
    ],
    "descriptionEn": "Manufacture of glues"
  },
  {
    "code": "20.59.30",
    "description": "Fabbricazione di oli essenziali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.53.00"
    ],
    "descriptionEn": "Manufacture of essential oils"
  },
  {
    "code": "20.59.91",
    "description": "Fabbricazione di liquidi per inalazione per sigarette elettroniche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.59.90"
    ],
    "descriptionEn": "Manufacture of e-liquids used in vaping devices"
  },
  {
    "code": "20.59.99",
    "description": "Fabbricazione di tutti gli altri prodotti chimici vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "20.59.10",
      "20.59.20",
      "20.59.30",
      "20.59.40",
      "20.59.50",
      "20.59.60",
      "20.59.70",
      "20.59.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of all other various chemical products n.e.c."
  },
  {
    "code": "20.60.00",
    "description": "Fabbricazione di fibre sintetiche e artificiali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "20.60.00"
    ],
    "descriptionEn": "Manufacture of man-made fibres"
  },
  {
    "code": "21.10.00",
    "description": "Fabbricazione di prodotti farmaceutici di base",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "21.10.00"
    ],
    "descriptionEn": "Manufacture of basic pharmaceutical products"
  },
  {
    "code": "21.20.01",
    "description": "Fabbricazione di sostanze diagnostiche radioattive in vivo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "21.20.01"
    ],
    "descriptionEn": "Manufacture of radioactive in-vivo diagnostic substances"
  },
  {
    "code": "21.20.09",
    "description": "Fabbricazione di medicinali e altri preparati farmaceutici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "21.20.09"
    ],
    "descriptionEn": "Manufacture of other pharmaceutical preparations"
  },
  {
    "code": "22.11.10",
    "description": "Fabbricazione di pneumatici e camere d'aria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.11.10"
    ],
    "descriptionEn": "Manufacture of rubber tyres and manufacture of tubes"
  },
  {
    "code": "22.11.20",
    "description": "Rigenerazione e ricostruzione di pneumatici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.11.20"
    ],
    "descriptionEn": "Retreading and rebuilding of rubber tyres"
  },
  {
    "code": "22.12.00",
    "description": "Fabbricazione di altri prodotti in gomma",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.19.09",
      "32.99.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other rubber products"
  },
  {
    "code": "22.21.00",
    "description": "Fabbricazione di lastre, fogli, tubi e profilati in materie plastiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.21.00",
      "22.29.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of plastic plates, sheets, tubes and profiles"
  },
  {
    "code": "22.22.00",
    "description": "Fabbricazione di imballaggi in materie plastiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.22.00"
    ],
    "descriptionEn": "Manufacture of plastic packing goods"
  },
  {
    "code": "22.23.00",
    "description": "Fabbricazione di porte e finestre in materie plastiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.23.02",
      "22.23.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of doors and windows of plastic"
  },
  {
    "code": "22.24.01",
    "description": "Fabbricazione di rivestimenti per pareti e pavimenti in materie plastiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.23.01"
    ],
    "descriptionEn": "Manufacture of wall and floor coverings of plastic"
  },
  {
    "code": "22.24.09",
    "description": "Fabbricazione di altri articoli in materie plastiche per l'edilizia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.23.09"
    ],
    "descriptionEn": "Manufacture of other builders' ware of plastic"
  },
  {
    "code": "22.25.00",
    "description": "Lavorazione e finitura di prodotti in materie plastiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.21.00",
      "22.22.00",
      "22.23.01",
      "22.23.02",
      "22.23.09",
      "22.29.02",
      "22.29.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Processing and finishing of plastic products"
  },
  {
    "code": "22.26.11",
    "description": "Fabbricazione di articoli e attrezzature per la pulizia per uso domestico in materie plastiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.29.09"
    ],
    "descriptionEn": "Manufacture of plastic equipment for cleaning for domestic use"
  },
  {
    "code": "22.26.12",
    "description": "Fabbricazione di articoli e attrezzature per la pulizia per uso non domestico in materie plastiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.29.09"
    ],
    "descriptionEn": "Manufacture of plastic equipment for cleaning for non-domestic use"
  },
  {
    "code": "22.26.91",
    "description": "Fabbricazione di articoli per l'ufficio e la scuola in materie plastiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "22.29.02"
    ],
    "descriptionEn": "Manufacture of plastic office and school supplies"
  },
  {
    "code": "22.26.99",
    "description": "Fabbricazione di altri prodotti vari in materie plastiche n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.29.01",
      "22.29.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other various plastic products n.e.c."
  },
  {
    "code": "23.11.00",
    "description": "Fabbricazione di vetro piano",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.11.00"
    ],
    "descriptionEn": "Manufacture of flat glass"
  },
  {
    "code": "23.12.00",
    "description": "Lavorazione e trasformazione del vetro piano",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.12.00"
    ],
    "descriptionEn": "Shaping and processing of flat glass"
  },
  {
    "code": "23.13.00",
    "description": "Fabbricazione di vetro cavo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.13.00"
    ],
    "descriptionEn": "Manufacture of hollow glass"
  },
  {
    "code": "23.14.00",
    "description": "Fabbricazione di fibre di vetro",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.14.00"
    ],
    "descriptionEn": "Manufacture of glass fibres"
  },
  {
    "code": "23.15.10",
    "description": "Lavorazione di vetro a mano e a soffio artistico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.19.20"
    ],
    "descriptionEn": "Glass blowing"
  },
  {
    "code": "23.15.90",
    "description": "Altre attività di fabbricazione e lavorazione di altro vetro incluso il vetro per usi tecnici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "23.19.10",
      "23.19.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other manufacture and processing of other glass, including technical glassware"
  },
  {
    "code": "23.20.00",
    "description": "Fabbricazione di prodotti refrattari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.20.00"
    ],
    "descriptionEn": "Manufacture of refractory products"
  },
  {
    "code": "23.31.00",
    "description": "Fabbricazione di piastrelle in ceramica per pavimenti e rivestimenti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.31.00"
    ],
    "descriptionEn": "Manufacture of ceramic tiles and flags"
  },
  {
    "code": "23.32.00",
    "description": "Fabbricazione di mattoni, tegole e altri prodotti per l'edilizia in terracotta",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.32.00"
    ],
    "descriptionEn": "Manufacture of bricks, tiles and construction products, in baked clay"
  },
  {
    "code": "23.41.00",
    "description": "Fabbricazione di prodotti in ceramica per usi domestici e ornamentali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.41.00"
    ],
    "descriptionEn": "Manufacture of ceramic household and ornamental articles"
  },
  {
    "code": "23.42.00",
    "description": "Fabbricazione di articoli sanitari in ceramica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.42.00"
    ],
    "descriptionEn": "Manufacture of ceramic sanitary fixtures"
  },
  {
    "code": "23.43.00",
    "description": "Fabbricazione di isolatori e di pezzi isolanti in ceramica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.43.00"
    ],
    "descriptionEn": "Manufacture of ceramic insulators and insulating fittings"
  },
  {
    "code": "23.44.00",
    "description": "Fabbricazione di altri prodotti in ceramica per uso tecnico e industriale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.44.00"
    ],
    "descriptionEn": "Manufacture of other technical ceramic products"
  },
  {
    "code": "23.45.00",
    "description": "Fabbricazione di altri prodotti in ceramica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.49.00"
    ],
    "descriptionEn": "Manufacture of other ceramic products"
  },
  {
    "code": "23.51.00",
    "description": "Produzione di cemento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.51.00"
    ],
    "descriptionEn": "Manufacture of cement"
  },
  {
    "code": "23.52.10",
    "description": "Produzione di calce",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.52.10"
    ],
    "descriptionEn": "Manufacture of lime"
  },
  {
    "code": "23.52.20",
    "description": "Produzione di gesso",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.52.20"
    ],
    "descriptionEn": "Manufacture of plaster"
  },
  {
    "code": "23.61.01",
    "description": "Fabbricazione di tubi prefabbricati in calcestruzzo per acqua potabile",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.61.00"
    ],
    "descriptionEn": "Manufacture of prefabricated concrete pipes for drinking water"
  },
  {
    "code": "23.61.02",
    "description": "Fabbricazione di caminetti prefabbricati in calcestruzzo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.61.00"
    ],
    "descriptionEn": "Manufacture of prefabricated concrete fireplaces"
  },
  {
    "code": "23.61.03",
    "description": "Fabbricazione di elementi prefabbricati in calcestruzzo per l'edilizia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.61.00"
    ],
    "descriptionEn": "Manufacture of precast concrete articles for construction purposes"
  },
  {
    "code": "23.61.04",
    "description": "Fabbricazione di strutture prefabbricate in calcestruzzo per l'edilizia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.61.00"
    ],
    "descriptionEn": "Manufacture of prefabricated concrete structures for construction purposes"
  },
  {
    "code": "23.61.09",
    "description": "Fabbricazione di prodotti in calcestruzzo per l'edilizia n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.61.00"
    ],
    "descriptionEn": "Manufacture of concrete products for construction purposes n.e.c."
  },
  {
    "code": "23.62.00",
    "description": "Fabbricazione di prodotti in gesso per l'edilizia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.62.00"
    ],
    "descriptionEn": "Manufacture of plaster products for construction purposes"
  },
  {
    "code": "23.63.00",
    "description": "Produzione di calcestruzzo pronto per l'uso",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.63.00"
    ],
    "descriptionEn": "Manufacture of ready-mixed concrete"
  },
  {
    "code": "23.64.00",
    "description": "Produzione di malta",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "23.63.00",
      "23.64.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of mortars"
  },
  {
    "code": "23.65.01",
    "description": "Fabbricazione di prodotti in sostanze vegetali agglomerate con cemento, gesso o altri leganti minerali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.65.00"
    ],
    "descriptionEn": "Manufacture of products of vegetable substances agglomerated with cement, plaster or other mineral binder"
  },
  {
    "code": "23.65.02",
    "description": "Fabbricazione di prodotti in asbesto-cemento o cellulosa fibrocemento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.65.00"
    ],
    "descriptionEn": "Manufacture of articles of asbestos-cement or cellulose fibre-cement"
  },
  {
    "code": "23.66.01",
    "description": "Fabbricazione di statue, bassorilievi e altorilievi, vasi e fioriere",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.69.00"
    ],
    "descriptionEn": "Manufacture of statuary, bas- and haut-reliefs, vases, flowerpots"
  },
  {
    "code": "23.66.09",
    "description": "Fabbricazione di altri prodotti in calcestruzzo, cemento e gesso n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "22.23.09",
      "23.69.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other articles of concrete, cement and plaster n.e.c."
  },
  {
    "code": "23.70.10",
    "description": "Taglio e lavorazione di pietre e di marmo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.70.10"
    ],
    "descriptionEn": "Cutting and processing of stone and marble"
  },
  {
    "code": "23.70.20",
    "description": "Lavorazione artistica di marmo e di altre pietre affini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.70.20"
    ],
    "descriptionEn": "Shaping and finishing of stone and marble"
  },
  {
    "code": "23.70.30",
    "description": "Frantumazione di pietre",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.70.30"
    ],
    "descriptionEn": "Crushing of stone"
  },
  {
    "code": "23.91.00",
    "description": "Fabbricazione di prodotti abrasivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "23.91.00"
    ],
    "descriptionEn": "Manufacture of abrasive products"
  },
  {
    "code": "23.99.00",
    "description": "Fabbricazione di altri prodotti in minerali non metalliferi n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "13.20.00",
      "23.99.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other non-metallic mineral products n.e.c."
  },
  {
    "code": "24.10.00",
    "description": "Fabbricazione di ferro, acciaio e ferroleghe",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.10.00"
    ],
    "descriptionEn": "Manufacture of basic iron and steel and of ferro-alloys"
  },
  {
    "code": "24.20.10",
    "description": "Fabbricazione di tubi, condotti, profilati cavi non saldati e relativi raccordi in acciaio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.20.10"
    ],
    "descriptionEn": "Manufacture of seamless tubes, pipes, hollow profiles and related fittings, of steel"
  },
  {
    "code": "24.20.20",
    "description": "Fabbricazione di tubi, condotti, profilati cavi saldati e relativi raccordi in acciaio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.20.20"
    ],
    "descriptionEn": "Manufacture of welded tubes, pipes, hollow profiles and related fittings, of steel"
  },
  {
    "code": "24.31.00",
    "description": "Trafilatura a freddo di barre",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.31.00"
    ],
    "descriptionEn": "Cold drawing of bars"
  },
  {
    "code": "24.32.00",
    "description": "Laminazione a freddo di nastri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.32.00"
    ],
    "descriptionEn": "Cold rolling of narrow strip"
  },
  {
    "code": "24.33.01",
    "description": "Profilatura mediante formatura o piegatura a freddo di profilati aperti e lamiere grecate",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "24.33.02 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of open sections and ribbed sheets"
  },
  {
    "code": "24.33.02",
    "description": "Profilatura mediante formatura o piegatura a freddo di pannelli stratificati",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.33.01"
    ],
    "descriptionEn": "Manufacture of sandwich panels"
  },
  {
    "code": "24.33.03",
    "description": "Presagomatura dell'acciaio per cemento armato e attività simili",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "24.33.02 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Pre-shaping of reinforcing steel and similar activities"
  },
  {
    "code": "24.34.00",
    "description": "Trafilatura a freddo di fili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.34.00"
    ],
    "descriptionEn": "Cold drawing of wire"
  },
  {
    "code": "24.41.00",
    "description": "Produzione di metalli preziosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.41.00"
    ],
    "descriptionEn": "Precious metals production"
  },
  {
    "code": "24.42.00",
    "description": "Produzione di alluminio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.42.00"
    ],
    "descriptionEn": "Aluminium production"
  },
  {
    "code": "24.43.00",
    "description": "Produzione di piombo, zinco e stagno",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.43.00"
    ],
    "descriptionEn": "Lead, zinc and tin production"
  },
  {
    "code": "24.44.00",
    "description": "Produzione di rame",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.44.00"
    ],
    "descriptionEn": "Copper production"
  },
  {
    "code": "24.45.00",
    "description": "Produzione di altri metalli non ferrosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.45.00"
    ],
    "descriptionEn": "Other non-ferrous metal production"
  },
  {
    "code": "24.46.00",
    "description": "Trattamento di combustibili nucleari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.46.00"
    ],
    "descriptionEn": "Processing of nuclear fuel"
  },
  {
    "code": "24.51.01",
    "description": "Fusione di getti in ghisa grigia o lamellare",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.51.00"
    ],
    "descriptionEn": "Casting of grey iron"
  },
  {
    "code": "24.51.02",
    "description": "Fusione di getti in ghisa duttile",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.51.00"
    ],
    "descriptionEn": "Casting of ductile iron"
  },
  {
    "code": "24.51.09",
    "description": "Fusione di getti in ghisa n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.51.00"
    ],
    "descriptionEn": "Casting of iron n.e.c."
  },
  {
    "code": "24.52.00",
    "description": "Fusione di getti in acciaio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.52.00"
    ],
    "descriptionEn": "Casting of steel"
  },
  {
    "code": "24.53.01",
    "description": "Fusione di getti in alluminio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.53.00"
    ],
    "descriptionEn": "Casting of aluminium"
  },
  {
    "code": "24.53.02",
    "description": "Fusione di getti in magnesio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.53.00"
    ],
    "descriptionEn": "Casting of magnesium"
  },
  {
    "code": "24.53.03",
    "description": "Fusione di getti in superleghe a base cobalto",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.53.00"
    ],
    "descriptionEn": "Casting of cobalt"
  },
  {
    "code": "24.53.09",
    "description": "Fusione di getti in metalli leggeri n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.53.00"
    ],
    "descriptionEn": "Casting of light metals n.e.c."
  },
  {
    "code": "24.54.01",
    "description": "Fusione di getti in rame",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.54.00"
    ],
    "descriptionEn": "Casting of copper"
  },
  {
    "code": "24.54.02",
    "description": "Fusione di getti in zinco",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.53.00"
    ],
    "descriptionEn": "Casting of zinc"
  },
  {
    "code": "24.54.03",
    "description": "Fusione di getti in nichel",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.54.00"
    ],
    "descriptionEn": "Casting of nickel"
  },
  {
    "code": "24.54.09",
    "description": "Fusione di getti in altri metalli non ferrosi n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "24.54.00"
    ],
    "descriptionEn": "Casting of other non-ferrous metals n.e.c."
  },
  {
    "code": "25.11.00",
    "description": "Fabbricazione di strutture metalliche e di parti di strutture metalliche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.11.00"
    ],
    "descriptionEn": "Manufacture of metal structures and parts of structures"
  },
  {
    "code": "25.12.10",
    "description": "Fabbricazione di porte, finestre e loro telai, imposte e cancelli in metallo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "25.12.10",
      "25.99.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of metal doors, windows and their frames, shutters and gates"
  },
  {
    "code": "25.12.20",
    "description": "Fabbricazione di tende in metallo e prodotti simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.12.20"
    ],
    "descriptionEn": "Manufacture of metal blinds and similar products"
  },
  {
    "code": "25.21.10",
    "description": "Fabbricazione di radiatori e contenitori in metallo per caldaie per il riscaldamento centrale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.21.00"
    ],
    "descriptionEn": "Manufacture of central heating radiators and boilers"
  },
  {
    "code": "25.21.20",
    "description": "Fabbricazione di generatori di vapore",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.30.00"
    ],
    "descriptionEn": "Manufacture of steam generators"
  },
  {
    "code": "25.22.00",
    "description": "Fabbricazione di altre cisterne, serbatoi e contenitori in metallo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.29.00"
    ],
    "descriptionEn": "Manufacture of other tanks, reservoirs and containers of metal"
  },
  {
    "code": "25.30.10",
    "description": "Fabbricazione di armi e munizioni per uso militare",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.40.00"
    ],
    "descriptionEn": "Manufacture of military weapons and ammunition"
  },
  {
    "code": "25.30.20",
    "description": "Fabbricazione di armi e munizioni per uso sportivo e civile",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.40.00"
    ],
    "descriptionEn": "Manufacture of sporting and civilian firearms and ammunition"
  },
  {
    "code": "25.40.00",
    "description": "Fucinatura e formatura dei metalli e metallurgia delle polveri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.50.00"
    ],
    "descriptionEn": "Forging and shaping metal and powder metallurgy"
  },
  {
    "code": "25.51.00",
    "description": "Rivestimento dei metalli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.61.00"
    ],
    "descriptionEn": "Coating of metals"
  },
  {
    "code": "25.52.00",
    "description": "Trattamento termico dei metalli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.61.00"
    ],
    "descriptionEn": "Heat treatment of metals"
  },
  {
    "code": "25.53.00",
    "description": "Lavori di meccanica generale dei metalli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "25.61.00",
      "25.62.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Machining of metals"
  },
  {
    "code": "25.61.00",
    "description": "Fabbricazione di articoli di coltelleria e posateria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.71.00"
    ],
    "descriptionEn": "Manufacture of cutlery"
  },
  {
    "code": "25.62.00",
    "description": "Fabbricazione di serrature e cerniere",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.72.00"
    ],
    "descriptionEn": "Manufacture of locks and hinges"
  },
  {
    "code": "25.63.11",
    "description": "Fabbricazione di utensileria ad azionamento manuale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.73.11"
    ],
    "descriptionEn": "Manufacture of hand tools"
  },
  {
    "code": "25.63.12",
    "description": "Fabbricazione di parti intercambiabili per macchine utensili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.73.12"
    ],
    "descriptionEn": "Manufacture of interchangeable tools"
  },
  {
    "code": "25.63.20",
    "description": "Fabbricazione di stampi, portastampi, sagome, forme per macchine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.73.20"
    ],
    "descriptionEn": "Manufacture of moulding boxes and moulds"
  },
  {
    "code": "25.91.00",
    "description": "Fabbricazione di bidoni in acciaio e di contenitori simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.91.00"
    ],
    "descriptionEn": "Manufacture of steel drums and similar containers"
  },
  {
    "code": "25.92.00",
    "description": "Fabbricazione di imballaggi in metallo leggero",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.92.00"
    ],
    "descriptionEn": "Manufacture of light metal packaging"
  },
  {
    "code": "25.93.10",
    "description": "Fabbricazione di prodotti fabbricati con fili metallici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.93.10"
    ],
    "descriptionEn": "Manufacture of wire products"
  },
  {
    "code": "25.93.20",
    "description": "Fabbricazione di catene",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.93.30"
    ],
    "descriptionEn": "Manufacture of chain"
  },
  {
    "code": "25.93.30",
    "description": "Fabbricazione di molle",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.93.20"
    ],
    "descriptionEn": "Manufacture of springs"
  },
  {
    "code": "25.94.00",
    "description": "Fabbricazione di articoli di bulloneria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.94.00"
    ],
    "descriptionEn": "Manufacture of fasteners and screw machine products"
  },
  {
    "code": "25.99.10",
    "description": "Fabbricazione di articoli domestici in metallo per la cucina e le stanze da bagno",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "25.99.19",
      "25.99.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of metal household articles for bathroom and kitchen"
  },
  {
    "code": "25.99.20",
    "description": "Fabbricazione di casseforti, cassette di sicurezza e porte metalliche blindate",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "25.99.20"
    ],
    "descriptionEn": "Manufacture of safes, strongboxes and metal armoured doors"
  },
  {
    "code": "25.99.90",
    "description": "Fabbricazione di altri prodotti vari in metallo n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "25.11.00",
      "25.99.11",
      "25.99.30",
      "25.99.91",
      "25.99.99",
      "32.99.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other various fabricated metal products n.e.c."
  },
  {
    "code": "26.11.00",
    "description": "Fabbricazione di componenti elettronici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.11.01",
      "26.11.09",
      "27.11.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of electronic components"
  },
  {
    "code": "26.12.00",
    "description": "Fabbricazione di schede elettroniche integrate",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.12.00"
    ],
    "descriptionEn": "Manufacture of loaded electronic boards"
  },
  {
    "code": "26.20.00",
    "description": "Fabbricazione di computer e unità periferiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.20.00",
      "28.23.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of computers and peripheral equipment"
  },
  {
    "code": "26.30.01",
    "description": "Fabbricazione di apparecchiature trasmittenti radiotelevisive",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.30.10"
    ],
    "descriptionEn": "Manufacture of radio and television studio and broadcasting equipment"
  },
  {
    "code": "26.30.09",
    "description": "Fabbricazione di altre apparecchiature per le comunicazioni",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.30.29"
    ],
    "descriptionEn": "Manufacture of other communication equipment"
  },
  {
    "code": "26.40.01",
    "description": "Fabbricazione di console per videogiochi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.40.02"
    ],
    "descriptionEn": "Manufacture of video game consoles"
  },
  {
    "code": "26.40.09",
    "description": "Fabbricazione di altri prodotti di elettronica di consumo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.20.00",
      "26.40.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other consumer electronics"
  },
  {
    "code": "26.51.10",
    "description": "Fabbricazione di strumenti per navigazione, idrologia, geofisica e meteorologia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.51.10",
      "26.51.21"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of instruments and appliances for navigation, hydrology, geophysics and meteorology"
  },
  {
    "code": "26.51.21",
    "description": "Fabbricazione di sistemi antifurto e antincendio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.30.21"
    ],
    "descriptionEn": "Manufacture of burglar and fire alarm systems"
  },
  {
    "code": "26.51.29",
    "description": "Fabbricazione di altri strumenti e apparecchi di misurazione e prova n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.51.21",
      "26.51.29"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other instruments and appliances for measuring and testing n.e.c."
  },
  {
    "code": "26.52.00",
    "description": "Fabbricazione di orologi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.52.00"
    ],
    "descriptionEn": "Manufacture of watches and clocks"
  },
  {
    "code": "26.60.01",
    "description": "Fabbricazione di apparecchiature per irradiazione, elettromedicali ed elettroterapeutiche per usi medici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.60.02",
      "26.60.09",
      "32.50.12"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of medical irradiation, electromedical and electrotherapeutic equipment"
  },
  {
    "code": "26.60.02",
    "description": "Fabbricazione di apparecchiature per irradiazione, elettromedicali ed elettroterapeutiche per usi non medici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "26.60.01",
      "26.60.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of non-medical irradiation, electromedical and electrotherapeutic equipment"
  },
  {
    "code": "26.70.11",
    "description": "Fabbricazione di strumenti ottici e strumenti ottici di precisione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.70.11"
    ],
    "descriptionEn": "Manufacture of optical instruments and optical precision tools"
  },
  {
    "code": "26.70.12",
    "description": "Fabbricazione di strumenti ottici di misurazione e controllo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.70.12"
    ],
    "descriptionEn": "Manufacture of optical measuring and checking devices and instruments"
  },
  {
    "code": "26.70.20",
    "description": "Fabbricazione di supporti magnetici e ottici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.80.00"
    ],
    "descriptionEn": "Manufacture of magnetic and optical media"
  },
  {
    "code": "26.70.30",
    "description": "Fabbricazione di apparecchiature fotografiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "26.70.20"
    ],
    "descriptionEn": "Manufacture of photographic equipment"
  },
  {
    "code": "27.11.00",
    "description": "Fabbricazione di motori, generatori e trasformatori elettrici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.11.00",
      "27.12.00",
      "27.90.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of electric motors, generators and transformers"
  },
  {
    "code": "27.12.00",
    "description": "Fabbricazione di apparecchiature per la distribuzione e il controllo dell'elettricità",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.12.00"
    ],
    "descriptionEn": "Manufacture of electricity distribution and control apparatus"
  },
  {
    "code": "27.20.00",
    "description": "Fabbricazione di batterie e accumulatori",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.20.00"
    ],
    "descriptionEn": "Manufacture of batteries and accumulators"
  },
  {
    "code": "27.31.00",
    "description": "Fabbricazione di cavi in fibra ottica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.31.01",
      "27.31.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of fibre optic cables"
  },
  {
    "code": "27.32.00",
    "description": "Fabbricazione di altri fili e cavi elettronici ed elettrici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.32.00"
    ],
    "descriptionEn": "Manufacture of other electronic and electric wires and cables"
  },
  {
    "code": "27.33.00",
    "description": "Fabbricazione di attrezzature per cablaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.33.01",
      "27.33.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of wiring devices"
  },
  {
    "code": "27.40.01",
    "description": "Fabbricazione di apparecchiature per l'illuminazione per mezzi di trasporto",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.40.01"
    ],
    "descriptionEn": "Manufacture of lighting equipment for transportation equipment"
  },
  {
    "code": "27.40.02",
    "description": "Fabbricazione di luminarie per feste",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.40.09 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of festive illuminations"
  },
  {
    "code": "27.40.09",
    "description": "Fabbricazione di altre apparecchiature per l'illuminazione",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "27.40.09 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other lighting equipment"
  },
  {
    "code": "27.51.00",
    "description": "Fabbricazione di elettrodomestici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.51.00"
    ],
    "descriptionEn": "Manufacture of electric domestic appliances"
  },
  {
    "code": "27.52.00",
    "description": "Fabbricazione di apparecchi non elettrici per uso domestico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.52.00"
    ],
    "descriptionEn": "Manufacture of non-electric domestic appliances"
  },
  {
    "code": "27.90.01",
    "description": "Fabbricazione di apparecchiature elettriche per saldatura e brasatura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.90.01"
    ],
    "descriptionEn": "Manufacture of electrical welding and soldering equipment"
  },
  {
    "code": "27.90.02",
    "description": "Fabbricazione di insegne elettriche e apparecchiature elettriche di segnalazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.90.02"
    ],
    "descriptionEn": "Manufacture of electrical signs and electrical signalling equipment"
  },
  {
    "code": "27.90.03",
    "description": "Fabbricazione di capacitori, resistenze, condensatori elettrici e simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.90.03"
    ],
    "descriptionEn": "Manufacture of electrical capacitors, resistors, condensers and similar components"
  },
  {
    "code": "27.90.04",
    "description": "Fabbricazione di apparecchiature elettriche per parrucchieri, solarium e centri estetici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.30"
    ],
    "descriptionEn": "Manufacture of electrical equipment for hairdressers, solariums and beauty centres"
  },
  {
    "code": "27.90.09",
    "description": "Fabbricazione di altre apparecchiature elettriche n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.90.09",
      "28.49.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other electrical equipment n.e.c."
  },
  {
    "code": "28.11.10",
    "description": "Fabbricazione di motori, esclusi motori per aeromobili, veicoli e motocicli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.11.11",
      "28.11.12"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of engines, except aircraft, vehicle and cycle engines"
  },
  {
    "code": "28.11.20",
    "description": "Fabbricazione di turbine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.11.20"
    ],
    "descriptionEn": "Manufacture of turbines"
  },
  {
    "code": "28.12.00",
    "description": "Fabbricazione di apparecchiature fluidodinamiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.12.00"
    ],
    "descriptionEn": "Manufacture of fluid power equipment"
  },
  {
    "code": "28.13.00",
    "description": "Fabbricazione di altre pompe e compressori",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.13.00"
    ],
    "descriptionEn": "Manufacture of other pumps and compressors"
  },
  {
    "code": "28.14.00",
    "description": "Fabbricazione di altri rubinetti e valvole",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.14.00"
    ],
    "descriptionEn": "Manufacture of other taps and valves"
  },
  {
    "code": "28.15.00",
    "description": "Fabbricazione di cuscinetti, ingranaggi e organi di trasmissione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.15.10",
      "28.15.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of bearings, gears, gearing and driving elements"
  },
  {
    "code": "28.21.10",
    "description": "Fabbricazione di forni",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.21.10"
    ],
    "descriptionEn": "Manufacture of ovens and furnaces"
  },
  {
    "code": "28.21.20",
    "description": "Fabbricazione di caldaie e apparecchiature fisse per il riscaldamento domestico",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "25.21.00",
      "28.21.21",
      "28.21.29",
      "28.25.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of permanent household heating equipment"
  },
  {
    "code": "28.22.01",
    "description": "Fabbricazione di ascensori, scale mobili e tappeti mobili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.22.01"
    ],
    "descriptionEn": "Manufacture of lifts, escalators and moving walkways"
  },
  {
    "code": "28.22.09",
    "description": "Fabbricazione di altri apparecchi di sollevamento e movimentazione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.22.01",
      "28.22.02",
      "28.22.03",
      "28.22.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other lifting and handling equipment"
  },
  {
    "code": "28.23.00",
    "description": "Fabbricazione di macchine e attrezzature per ufficio, esclusi computer e unità periferiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.23.09"
    ],
    "descriptionEn": "Manufacture of office machinery and equipment, except computers and peripheral equipment"
  },
  {
    "code": "28.24.00",
    "description": "Fabbricazione di utensili portatili a motore",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.24.00"
    ],
    "descriptionEn": "Manufacture of power-driven hand tools"
  },
  {
    "code": "28.25.00",
    "description": "Fabbricazione di apparecchiature di climatizzazione per uso non domestico",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.21.29",
      "28.25.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of non-domestic air conditioning equipment"
  },
  {
    "code": "28.29.10",
    "description": "Fabbricazione di bilance e distributori automatici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.10"
    ],
    "descriptionEn": "Manufacture of weighing machinery and automatic goods vending machines"
  },
  {
    "code": "28.29.20",
    "description": "Fabbricazione di impianti di distillazione o rettificazione per raffinerie di petrolio e industrie chimiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.20"
    ],
    "descriptionEn": "Manufacture of distilling or rectifying plant for petroleum refineries and chemical industries"
  },
  {
    "code": "28.29.30",
    "description": "Fabbricazione di macchine per la dosatura, la confezione e per l'imballaggio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.30"
    ],
    "descriptionEn": "Manufacture of packing and wrapping machinery"
  },
  {
    "code": "28.29.41",
    "description": "Fabbricazione di macchine per la pulizia di pavimenti, superfici e ambienti per uso non domestico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.92"
    ],
    "descriptionEn": "Manufacture of cleaning machines for cleaning floors, surfaces and rooms for non-domestic use"
  },
  {
    "code": "28.29.49",
    "description": "Fabbricazione di altre macchine per la pulizia per uso non domestico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.92"
    ],
    "descriptionEn": "Manufacture of other cleaning machines for non-domestic use"
  },
  {
    "code": "28.29.91",
    "description": "Fabbricazione di apparecchi per depurare e filtrare liquidi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.91"
    ],
    "descriptionEn": "Manufacture of filtering or purifying machinery and apparatus for liquids"
  },
  {
    "code": "28.29.92",
    "description": "Fabbricazione di livelle, metri doppi a nastro e utensili simili, strumenti di precisione per meccanica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.29.93"
    ],
    "descriptionEn": "Manufacture of levels, tape measures and similar hand tools, machinists' precision tools"
  },
  {
    "code": "28.29.99",
    "description": "Fabbricazione di altre macchine varie di impiego generale n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.29.99",
      "33.12.55"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other various general-purpose machinery n.e.c."
  },
  {
    "code": "28.30.10",
    "description": "Fabbricazione di trattori per l'agricoltura e la silvicoltura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.30.10",
      "28.92.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of agriculture and forestry tractors"
  },
  {
    "code": "28.30.91",
    "description": "Fabbricazione di macchine per il giardinaggio e la cura del verde",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.30.90"
    ],
    "descriptionEn": "Manufacture of gardening and landscaping machinery"
  },
  {
    "code": "28.30.99",
    "description": "Fabbricazione di altre macchine per l'agricoltura e la silvicoltura n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.30.90"
    ],
    "descriptionEn": "Manufacture of other agricultural and forestry machinery n.e.c."
  },
  {
    "code": "28.41.00",
    "description": "Fabbricazione di macchine per la deformazione dei metalli e di altre macchine utensili per la lavorazione dei metalli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.41.00",
      "28.49.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of metal forming machinery and machine tools for metal work"
  },
  {
    "code": "28.42.00",
    "description": "Fabbricazione di altre macchine utensili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.49.09"
    ],
    "descriptionEn": "Manufacture of other machine tools"
  },
  {
    "code": "28.91.00",
    "description": "Fabbricazione di macchine per la metallurgia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.91.00"
    ],
    "descriptionEn": "Manufacture of machinery for metallurgy"
  },
  {
    "code": "28.92.00",
    "description": "Fabbricazione di macchine da miniera, cava e cantiere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.92.01",
      "28.92.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of machinery for mining, quarrying and construction"
  },
  {
    "code": "28.93.00",
    "description": "Fabbricazione di macchine per l'industria alimentare, delle bevande e del tabacco",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.29.91",
      "28.93.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of machinery for food, beverage and tobacco processing"
  },
  {
    "code": "28.94.10",
    "description": "Fabbricazione di macchine tessili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.94.10"
    ],
    "descriptionEn": "Manufacture of textile machinery"
  },
  {
    "code": "28.94.20",
    "description": "Fabbricazione di macchine per la lavorazione delle pelli e del cuoio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.94.20"
    ],
    "descriptionEn": "Manufacture of leather machinery"
  },
  {
    "code": "28.94.30",
    "description": "Fabbricazione di macchine per lavanderie e stirerie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.94.30"
    ],
    "descriptionEn": "Manufacture of laundry machinery"
  },
  {
    "code": "28.95.00",
    "description": "Fabbricazione di macchine per l'industria della carta e del cartone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.95.00"
    ],
    "descriptionEn": "Manufacture of machinery for paper and paperboard production"
  },
  {
    "code": "28.96.00",
    "description": "Fabbricazione di macchine per l'industria delle materie plastiche e della gomma",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.96.00"
    ],
    "descriptionEn": "Manufacture of plastics and rubber machinery"
  },
  {
    "code": "28.97.01",
    "description": "Fabbricazione di macchine per la produzione additiva per deposizione di materiali metallici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.99"
    ],
    "descriptionEn": "Manufacture of additive manufacturing machinery by metal deposit"
  },
  {
    "code": "28.97.02",
    "description": "Fabbricazione di macchine per la produzione additiva per deposizione di materie plastiche o di gomma",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.96.00"
    ],
    "descriptionEn": "Manufacture of additive manufacturing machinery by plastics or rubber deposit"
  },
  {
    "code": "28.97.09",
    "description": "Fabbricazione di macchine per la produzione additiva n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.99"
    ],
    "descriptionEn": "Manufacture of additive manufacturing machinery n.e.c."
  },
  {
    "code": "28.99.10",
    "description": "Fabbricazione di macchine per la stampa e la legatoria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.10"
    ],
    "descriptionEn": "Manufacture of printing and bookbinding machines"
  },
  {
    "code": "28.99.20",
    "description": "Fabbricazione di robot industriali con compiti multipli per scopi speciali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.20"
    ],
    "descriptionEn": "Manufacture of industrial robots for multiple uses"
  },
  {
    "code": "28.99.91",
    "description": "Fabbricazione di apparecchiature per il lancio di aeromobili, catapulte per portaerei e relative attrezzature",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.91"
    ],
    "descriptionEn": "Manufacture of aircraft launching gear, aircraft carrier catapults and related equipment"
  },
  {
    "code": "28.99.92",
    "description": "Fabbricazione di giostre, altalene e altre attrazioni di divertimento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.92"
    ],
    "descriptionEn": "Manufacture of roundabouts, swings and other fairground amusements"
  },
  {
    "code": "28.99.93",
    "description": "Fabbricazione di apparecchiature per l'allineamento e il bilanciamento delle ruote e altre apparecchiature per il bilanciamento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.93"
    ],
    "descriptionEn": "Manufacture of tyre alignment and balancing equipment and other balancing equipment"
  },
  {
    "code": "28.99.99",
    "description": "Fabbricazione di tutte le altre macchine varie per impieghi speciali n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "28.99.99"
    ],
    "descriptionEn": "Manufacture of all other various special-purpose machinery n.e.c."
  },
  {
    "code": "29.10.00",
    "description": "Fabbricazione di autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.11.00",
      "29.10.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of motor vehicles"
  },
  {
    "code": "29.20.00",
    "description": "Fabbricazione di carrozzerie per autoveicoli; fabbricazione di rimorchi e semirimorchi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "29.20.00"
    ],
    "descriptionEn": "Manufacture of bodies and coachwork for motor vehicles; manufacture of trailers and semi-trailers"
  },
  {
    "code": "29.31.00",
    "description": "Fabbricazione di apparecchiature elettriche ed elettroniche per autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "27.90.09",
      "29.31.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of electrical and electronic equipment for motor vehicles"
  },
  {
    "code": "29.32.00",
    "description": "Fabbricazione di altre parti e accessori per autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "23.12.00",
      "28.11.12",
      "28.25.00",
      "29.32.01",
      "29.32.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other parts and accessories for motor vehicles"
  },
  {
    "code": "30.11.00",
    "description": "Costruzione di navi e di strutture galleggianti per scopi civili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.01",
      "30.11.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Building of civilian ships and floating structures"
  },
  {
    "code": "30.12.00",
    "description": "Costruzione di imbarcazioni da diporto e sportive",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.12.00"
    ],
    "descriptionEn": "Building of pleasure and sporting boats"
  },
  {
    "code": "30.13.00",
    "description": "Costruzione di navi e imbarcazioni per scopi militari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.01",
      "30.11.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Building of military ships and vessels"
  },
  {
    "code": "30.20.00",
    "description": "Costruzione di locomotive e di materiale rotabile ferro-tranviario",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.20.01",
      "30.20.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of railway locomotives and rolling stock"
  },
  {
    "code": "30.31.00",
    "description": "Fabbricazione di aeromobili, veicoli spaziali e relativi equipaggiamenti per scopi civili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.30.01",
      "30.30.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of civilian air and spacecraft and related machinery"
  },
  {
    "code": "30.32.00",
    "description": "Fabbricazione di aeromobili, veicoli spaziali e relativi equipaggiamenti per scopi militari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.30.01",
      "30.30.02",
      "30.30.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of military air and spacecraft and related machinery"
  },
  {
    "code": "30.40.00",
    "description": "Fabbricazione di veicoli militari da combattimento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.40.00"
    ],
    "descriptionEn": "Manufacture of military fighting vehicles"
  },
  {
    "code": "30.91.11",
    "description": "Fabbricazione di motori per motocicli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.91.11"
    ],
    "descriptionEn": "Manufacture of engines for motorcycles"
  },
  {
    "code": "30.91.12",
    "description": "Fabbricazione di motocicli, esclusi motori",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.91.12"
    ],
    "descriptionEn": "Manufacture of motorcycles, other than engines"
  },
  {
    "code": "30.91.20",
    "description": "Fabbricazione di parti e accessori per motocicli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "28.11.12",
      "30.91.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of parts and accessories for motorcycles"
  },
  {
    "code": "30.92.10",
    "description": "Fabbricazione di biciclette, escluse parti e accessori",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.91.12",
      "30.92.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of bicycles, other than parts and accessories"
  },
  {
    "code": "30.92.20",
    "description": "Fabbricazione di parti e accessori per biciclette",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.91.20",
      "30.92.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of parts and accessories for bicycles"
  },
  {
    "code": "30.92.30",
    "description": "Fabbricazione di veicoli per disabili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.92.30"
    ],
    "descriptionEn": "Manufacture of invalid carriages"
  },
  {
    "code": "30.92.40",
    "description": "Fabbricazione di carrozzine e passeggini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.92.40"
    ],
    "descriptionEn": "Manufacture of baby carriages"
  },
  {
    "code": "30.99.00",
    "description": "Fabbricazione di altri mezzi di trasporto n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "30.99.00"
    ],
    "descriptionEn": "Manufacture of other transport equipment n.e.c."
  },
  {
    "code": "31.00.11",
    "description": "Fabbricazione di moduli dedicati al comfort acustico per negozi, uffici e altri spazi per collettività",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "31.01.21",
      "31.01.22"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of acoustic absorbing furniture for shops, offices and other similar places"
  },
  {
    "code": "31.00.12",
    "description": "Fabbricazione di sedie e poltrone per negozi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.01.10"
    ],
    "descriptionEn": "Manufacture of chairs and seats for shops"
  },
  {
    "code": "31.00.13",
    "description": "Fabbricazione di altri mobili per negozi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "31.01.21",
      "31.01.22"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of furniture for shops other than chairs and seats"
  },
  {
    "code": "31.00.14",
    "description": "Fabbricazione di sedie e poltrone per uffici e altri spazi per collettività",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.01.10"
    ],
    "descriptionEn": "Manufacture of chairs and seats for offices and other similar places"
  },
  {
    "code": "31.00.15",
    "description": "Fabbricazione di altri mobili per uffici e altri spazi per collettività",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "31.01.21",
      "31.01.22"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of furniture for offices and other similar places other than chairs and seats"
  },
  {
    "code": "31.00.20",
    "description": "Fabbricazione di mobili da cucina",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.02.00"
    ],
    "descriptionEn": "Manufacture of kitchen furniture"
  },
  {
    "code": "31.00.31",
    "description": "Fabbricazione di mobili per arredo interno, esclusi mobili da cucina, sedie, divani e prodotti simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "23.42.00",
      "25.99.30",
      "31.09.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of home furniture, excluding kitchen furniture, chairs, sofas and similar products"
  },
  {
    "code": "31.00.32",
    "description": "Fabbricazione di mobili per arredo esterno",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "23.42.00",
      "25.99.30",
      "31.09.20",
      "31.09.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of outdoor furniture"
  },
  {
    "code": "31.00.33",
    "description": "Fabbricazione di sedie e sedili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.09.20"
    ],
    "descriptionEn": "Manufacture of chairs and seats"
  },
  {
    "code": "31.00.34",
    "description": "Fabbricazione di divani, divani letto e poltrone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.09.30"
    ],
    "descriptionEn": "Manufacture of sofas, sofa beds and sofa sets"
  },
  {
    "code": "31.00.35",
    "description": "Fabbricazione di materassi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.03.00"
    ],
    "descriptionEn": "Manufacture of mattresses"
  },
  {
    "code": "31.00.36",
    "description": "Fabbricazione di parti e accessori di mobili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.09.40"
    ],
    "descriptionEn": "Manufacture of furniture parts and accessories"
  },
  {
    "code": "31.00.37",
    "description": "Finitura di mobili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.09.50"
    ],
    "descriptionEn": "Finishing of furniture"
  },
  {
    "code": "31.00.39",
    "description": "Fabbricazione di altri mobili n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "31.09.90"
    ],
    "descriptionEn": "Manufacture of other furniture n.e.c."
  },
  {
    "code": "32.11.00",
    "description": "Coniazione di monete",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.11.00"
    ],
    "descriptionEn": "Striking of coins"
  },
  {
    "code": "32.12.10",
    "description": "Lavorazione di pietre preziose e semipreziose",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.12.20"
    ],
    "descriptionEn": "Production of precious and semi-precious stones in the worked state"
  },
  {
    "code": "32.12.20",
    "description": "Fabbricazione di gioielli e articoli di oreficeria in metalli preziosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.12.10"
    ],
    "descriptionEn": "Manufacture of jewellery and goldsmiths' articles of precious metals"
  },
  {
    "code": "32.13.00",
    "description": "Fabbricazione di bigiotteria e articoli simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "32.13.01",
      "32.13.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of imitation jewellery and related articles"
  },
  {
    "code": "32.20.00",
    "description": "Fabbricazione di strumenti musicali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.20.00"
    ],
    "descriptionEn": "Manufacture of musical instruments"
  },
  {
    "code": "32.30.01",
    "description": "Fabbricazione di attrezzature da palestra, per centri di fitness e per atletica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.30.00"
    ],
    "descriptionEn": "Manufacture of gymnasium, fitness centre or athletic equipment"
  },
  {
    "code": "32.30.09",
    "description": "Fabbricazione di altri articoli sportivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.30.00"
    ],
    "descriptionEn": "Manufacture of other sports goods"
  },
  {
    "code": "32.40.10",
    "description": "Fabbricazione di giochi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.40.10"
    ],
    "descriptionEn": "Manufacture of games"
  },
  {
    "code": "32.40.20",
    "description": "Fabbricazione di giocattoli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.40.20"
    ],
    "descriptionEn": "Manufacture of toys"
  },
  {
    "code": "32.50.10",
    "description": "Fabbricazione di protesi dentarie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.50.20"
    ],
    "descriptionEn": "Manufacture of dentures"
  },
  {
    "code": "32.50.20",
    "description": "Fabbricazione di altre protesi e ausili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "32.50.20",
      "32.50.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of other prosthetic devices and aids"
  },
  {
    "code": "32.50.30",
    "description": "Fabbricazione di lenti oftalmiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.50.40"
    ],
    "descriptionEn": "Manufacture of ophthalmic lenses"
  },
  {
    "code": "32.50.40",
    "description": "Fabbricazione di montature per occhiali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.50.50"
    ],
    "descriptionEn": "Manufacture of eyeglass frames"
  },
  {
    "code": "32.50.51",
    "description": "Fabbricazione di strumenti e apparecchiature mediche e dentistiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "32.50.12",
      "32.50.14"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of medical and dental instruments and appliances"
  },
  {
    "code": "32.50.52",
    "description": "Fabbricazione di forniture mediche e dentistiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "32.50.11",
      "32.99.19"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of medical and dental supplies"
  },
  {
    "code": "32.50.53",
    "description": "Fabbricazione di mobili per uso medico e dentistico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.50.13"
    ],
    "descriptionEn": "Manufacture of medical and dental furniture"
  },
  {
    "code": "32.91.00",
    "description": "Fabbricazione di scope e spazzole",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.91.00"
    ],
    "descriptionEn": "Manufacture of brooms and brushes"
  },
  {
    "code": "32.99.10",
    "description": "Fabbricazione di dispositivi protettivi di sicurezza",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "32.30.00",
      "32.99.11",
      "32.99.12",
      "32.99.13",
      "32.99.14",
      "32.99.19"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Manufacture of protective safety equipment"
  },
  {
    "code": "32.99.20",
    "description": "Fabbricazione di ombrelli, bottoni, chiusure lampo, parrucche e affini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.99.20"
    ],
    "descriptionEn": "Manufacture of umbrellas, buttons, zippers, wigs and similar articles"
  },
  {
    "code": "32.99.30",
    "description": "Fabbricazione di articoli di cancelleria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.99.30"
    ],
    "descriptionEn": "Manufacture of stationery articles"
  },
  {
    "code": "32.99.40",
    "description": "Fabbricazione di casse funebri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.99.40"
    ],
    "descriptionEn": "Manufacture of burial coffins"
  },
  {
    "code": "32.99.91",
    "description": "Fabbricazione di sigarette elettroniche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "27.90.09"
    ],
    "descriptionEn": "Manufacture of electronic cigarettes"
  },
  {
    "code": "32.99.99",
    "description": "Fabbricazione di altri articoli vari n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "32.99.90"
    ],
    "descriptionEn": "Manufacture of other various articles n.e.c."
  },
  {
    "code": "33.11.01",
    "description": "Riparazione e manutenzione di cisterne, serbatoi e contenitori in metallo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.11.06",
      "33.11.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of metal tanks, reservoirs and containers"
  },
  {
    "code": "33.11.02",
    "description": "Riparazione e manutenzione di utensileria ad azionamento manuale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.11.02"
    ],
    "descriptionEn": "Repair and maintenance of hand tools"
  },
  {
    "code": "33.11.03",
    "description": "Riparazione e manutenzione di stampi, portastampi, sagome, forme per macchine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.11.01"
    ],
    "descriptionEn": "Repair and maintenance of moulding boxes and moulds"
  },
  {
    "code": "33.11.04",
    "description": "Riparazione e manutenzione di casseforti, cassette di sicurezza, porte metalliche blindate",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.11.04"
    ],
    "descriptionEn": "Repair and maintenance of safes, strongboxes and metal armoured doors"
  },
  {
    "code": "33.11.05",
    "description": "Riparazione e manutenzione di armi da fuoco militari, di ordinanza e artiglieria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.11.03"
    ],
    "descriptionEn": "Repair and maintenance of military weapons, ordnance and artillery"
  },
  {
    "code": "33.11.06",
    "description": "Riparazione e manutenzione di armi per uso sportivo e civile",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.11.03",
      "33.11.05"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of sporting and civilian firearms"
  },
  {
    "code": "33.11.09",
    "description": "Riparazione e manutenzione di altri prodotti in metallo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.11.09"
    ],
    "descriptionEn": "Repair and maintenance of other fabricated metal products"
  },
  {
    "code": "33.12.10",
    "description": "Riparazione e manutenzione di motori, turbine, pompe, compressori e altri elementi simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.10"
    ],
    "descriptionEn": "Repair and maintenance of engines, pumps, compressors and other similar machinery"
  },
  {
    "code": "33.12.20",
    "description": "Riparazione e manutenzione di caldaie per processi industriali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.20"
    ],
    "descriptionEn": "Repair and maintenance of industrial process furnaces"
  },
  {
    "code": "33.12.30",
    "description": "Riparazione e manutenzione di apparecchi di sollevamento e movimentazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.30"
    ],
    "descriptionEn": "Repair and maintenance of lifting and handling equipment"
  },
  {
    "code": "33.12.40",
    "description": "Riparazione e manutenzione di impianti di refrigerazione industriale e di depurazione dell'aria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.40"
    ],
    "descriptionEn": "Repair and maintenance of industrial refrigeration equipment and air-purifying equipment"
  },
  {
    "code": "33.12.51",
    "description": "Riparazione e manutenzione di macchine e attrezzature per ufficio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.51"
    ],
    "descriptionEn": "Repair and maintenance of office machinery and equipment"
  },
  {
    "code": "33.12.52",
    "description": "Riparazione e manutenzione di bilance e distributori automatici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.52"
    ],
    "descriptionEn": "Repair and maintenance of weighing machinery and automatic goods vending machines"
  },
  {
    "code": "33.12.53",
    "description": "Riparazione e manutenzione di impianti di distillazione o rettificazione per raffinerie di petrolio e industrie chimiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.53"
    ],
    "descriptionEn": "Repair and maintenance of distilling or rectifying plant for petroleum refineries and chemical industries"
  },
  {
    "code": "33.12.54",
    "description": "Riparazione e manutenzione di macchine per impacchettare e imballare",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.54"
    ],
    "descriptionEn": "Repair and maintenance of packing and wrapping machinery"
  },
  {
    "code": "33.12.59",
    "description": "Riparazione e manutenzione di altre macchine di impiego generale n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.55",
      "33.12.59"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of other general-purpose machinery n.e.c."
  },
  {
    "code": "33.12.60",
    "description": "Riparazione e manutenzione di trattori agricoli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.60"
    ],
    "descriptionEn": "Repair and maintenance of agricultural tractors"
  },
  {
    "code": "33.12.70",
    "description": "Riparazione e manutenzione di altre macchine per l'agricoltura e la silvicoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.70"
    ],
    "descriptionEn": "Repair and maintenance of other machinery used in agriculture and forestry"
  },
  {
    "code": "33.12.91",
    "description": "Affilatura di lame e seghe per macchinari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.91"
    ],
    "descriptionEn": "Sharpening of machinery blades and saws"
  },
  {
    "code": "33.12.92",
    "description": "Riparazione e manutenzione di giostre, altalene e altre attrazioni di divertimento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.92"
    ],
    "descriptionEn": "Repair and maintenance of roundabouts, swings and other fairground amusements"
  },
  {
    "code": "33.12.99",
    "description": "Riparazione e manutenzione di altre macchine per impieghi speciali n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.12.99"
    ],
    "descriptionEn": "Repair and maintenance of other special-purpose machinery n.e.c."
  },
  {
    "code": "33.13.01",
    "description": "Riparazione e manutenzione di apparecchiature per irradiazione, elettromedicali ed elettroterapeutiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.13.03"
    ],
    "descriptionEn": "Repair and maintenance of irradiation, electromedical and electrotherapeutic equipment"
  },
  {
    "code": "33.13.02",
    "description": "Riparazione e manutenzione di strumenti e apparecchiature ottiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.13.01"
    ],
    "descriptionEn": "Repair and maintenance of optical instruments and equipment"
  },
  {
    "code": "33.13.09",
    "description": "Riparazione e manutenzione di altre apparecchiature elettroniche e ottiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.13.04",
      "33.13.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of other electronic and optical equipment"
  },
  {
    "code": "33.14.00",
    "description": "Riparazione e manutenzione di apparecchiature elettriche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.99",
      "33.14.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of electrical equipment"
  },
  {
    "code": "33.15.00",
    "description": "Riparazione e manutenzione di navi e imbarcazioni per scopi civili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.10",
      "33.15.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of civilian ships and boats"
  },
  {
    "code": "33.16.00",
    "description": "Riparazione e manutenzione di aeromobili e veicoli spaziali per scopi civili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.16.00"
    ],
    "descriptionEn": "Repair and maintenance of civilian air and spacecraft"
  },
  {
    "code": "33.17.00",
    "description": "Riparazione e manutenzione di altri mezzi di trasporto per scopi civili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.11.07",
      "33.17.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of other civilian transport equipment"
  },
  {
    "code": "33.18.10",
    "description": "Riparazione e manutenzione di veicoli da combattimento per scopi militari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.40.00",
      "33.12.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of military fighting vehicles"
  },
  {
    "code": "33.18.20",
    "description": "Riparazione e manutenzione di navi e imbarcazioni per scopi militari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.10",
      "33.15.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of military ships and boats"
  },
  {
    "code": "33.18.30",
    "description": "Riparazione e manutenzione di aeromobili e veicoli spaziali per scopi militari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.10",
      "33.16.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of military air and spacecraft"
  },
  {
    "code": "33.19.00",
    "description": "Riparazione e manutenzione di altre apparecchiature",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.12.99",
      "33.13.04",
      "33.19.01",
      "33.19.02",
      "33.19.03",
      "33.19.04",
      "33.19.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of other equipment"
  },
  {
    "code": "33.20.01",
    "description": "Installazione di motori, generatori e trasformatori elettrici e di apparecchiature per la distribuzione e il controllo della elettricità",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.01"
    ],
    "descriptionEn": "Installation of electric motors, generators, transformers and electricity distribution and control apparatus"
  },
  {
    "code": "33.20.02",
    "description": "Installazione di apparecchiature per le comunicazioni e di apparecchiature radiotelevisive",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.02"
    ],
    "descriptionEn": "Installation of communication, radio and television equipment"
  },
  {
    "code": "33.20.03",
    "description": "Installazione di strumenti e apparecchi di misurazione e controllo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.03"
    ],
    "descriptionEn": "Installation of measurement and testing equipment"
  },
  {
    "code": "33.20.04",
    "description": "Installazione di cisterne, serbatoi e contenitori in metallo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.04"
    ],
    "descriptionEn": "Installation of metal tanks, reservoirs and containers"
  },
  {
    "code": "33.20.05",
    "description": "Installazione di generatori di vapore",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.05"
    ],
    "descriptionEn": "Installation of steam or other generating boilers"
  },
  {
    "code": "33.20.06",
    "description": "Installazione di macchinari e attrezzature per ufficio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "33.20.06"
    ],
    "descriptionEn": "Installation of professional office machinery and equipment"
  },
  {
    "code": "33.20.07",
    "description": "Installazione di strumenti e apparecchiature mediche e dentistiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.20.07",
      "33.20.08"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Installation of medical and dental instruments and appliances"
  },
  {
    "code": "33.20.09",
    "description": "Installazione di altre macchine e apparecchiature industriali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.20.02",
      "33.20.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Installation of other industrial machinery and equipment"
  },
  {
    "code": "35.11.00",
    "description": "Produzione di energia elettrica da fonti non rinnovabili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.11.00"
    ],
    "descriptionEn": "Production of electricity from non-renewable sources"
  },
  {
    "code": "35.12.00",
    "description": "Produzione di energia elettrica da fonti rinnovabili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.11.00"
    ],
    "descriptionEn": "Production of electricity from renewable sources"
  },
  {
    "code": "35.13.00",
    "description": "Trasmissione di energia elettrica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.12.00"
    ],
    "descriptionEn": "Transmission of electricity"
  },
  {
    "code": "35.14.00",
    "description": "Distribuzione di energia elettrica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.13.00"
    ],
    "descriptionEn": "Distribution of electricity"
  },
  {
    "code": "35.15.00",
    "description": "Commercio di energia elettrica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.14.00"
    ],
    "descriptionEn": "Trade of electricity"
  },
  {
    "code": "35.16.00",
    "description": "Stoccaggio di energia elettrica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.11.00"
    ],
    "descriptionEn": "Storage of electricity"
  },
  {
    "code": "35.21.00",
    "description": "Produzione di gas",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.21.00"
    ],
    "descriptionEn": "Manufacture of gas"
  },
  {
    "code": "35.22.00",
    "description": "Distribuzione di combustibili gassosi mediante condotte",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.22.00"
    ],
    "descriptionEn": "Distribution of gaseous fuels through mains"
  },
  {
    "code": "35.23.00",
    "description": "Commercio di gas distribuito mediante condotte",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.23.00"
    ],
    "descriptionEn": "Trade of gas through mains"
  },
  {
    "code": "35.24.00",
    "description": "Stoccaggio di gas nell'ambito dei servizi di fornitura della rete",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.10.10"
    ],
    "descriptionEn": "Storage of gas as part of network supply services"
  },
  {
    "code": "35.30.00",
    "description": "Fornitura di vapore e aria condizionata",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "35.30.00"
    ],
    "descriptionEn": "Steam and air conditioning supply"
  },
  {
    "code": "35.40.00",
    "description": "Attività di servizi di intermediazione per l'energia elettrica e il gas naturale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "35.14.00",
      "35.23.00",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of brokers and agents for electric power and natural gas"
  },
  {
    "code": "36.00.00",
    "description": "Raccolta, trattamento e fornitura di acqua",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "36.00.00"
    ],
    "descriptionEn": "Water collection, treatment and supply"
  },
  {
    "code": "37.00.00",
    "description": "Gestione delle reti fognarie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "37.00.00"
    ],
    "descriptionEn": "Sewerage"
  },
  {
    "code": "38.11.00",
    "description": "Raccolta di rifiuti non pericolosi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.11.00",
      "38.12.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Collection of non-hazardous waste"
  },
  {
    "code": "38.12.00",
    "description": "Raccolta di rifiuti pericolosi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "38.12.00"
    ],
    "descriptionEn": "Collection of hazardous waste"
  },
  {
    "code": "38.21.11",
    "description": "Smantellamento di carcasse di navi per il recupero dei materiali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "38.31.20"
    ],
    "descriptionEn": "Dismantling of wrecks of ships for materials recovery"
  },
  {
    "code": "38.21.12",
    "description": "Smantellamento di altre carcasse",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "38.31.10"
    ],
    "descriptionEn": "Dismantling of wrecks of any type for materials recovery, other than ships"
  },
  {
    "code": "38.21.20",
    "description": "Recupero dei materiali da rifiuti metallici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "38.32.10"
    ],
    "descriptionEn": "Recovery of materials from metal waste"
  },
  {
    "code": "38.21.30",
    "description": "Recupero dei materiali da rifiuti plastici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "38.32.20"
    ],
    "descriptionEn": "Recovery of materials from plastics waste"
  },
  {
    "code": "38.21.40",
    "description": "Recupero dei materiali da altri rifiuti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.01",
      "38.32.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Recovery of materials from other waste"
  },
  {
    "code": "38.22.00",
    "description": "Recupero di energia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.09",
      "38.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Energy recovery"
  },
  {
    "code": "38.23.00",
    "description": "Altre attività di recupero dei rifiuti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.09",
      "38.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other waste recovery"
  },
  {
    "code": "38.31.00",
    "description": "Incenerimento senza recupero di energia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.09",
      "38.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Incineration without energy recovery"
  },
  {
    "code": "38.32.00",
    "description": "Conferimento in discarica o stoccaggio permanente",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.09",
      "38.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Landfilling or permanent storage"
  },
  {
    "code": "38.33.00",
    "description": "Altre attività di smaltimento dei rifiuti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "38.21.09",
      "38.22.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other waste disposal"
  },
  {
    "code": "39.00.01",
    "description": "Attività di rimozione di amianto, vernici a base di piombo e altri materiali tossici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "39.00.01",
      "39.00.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Asbestos, lead paint, and other toxic material abatement"
  },
  {
    "code": "39.00.09",
    "description": "Attività di risanamento e altri servizi di gestione dei rifiuti n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "39.00.09"
    ],
    "descriptionEn": "Remediation activities and other waste management service activities n.e.c."
  },
  {
    "code": "41.00.00",
    "description": "Costruzione di edifici residenziali e non residenziali",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "41.20.00"
    ],
    "descriptionEn": "Construction of residential and non-residential buildings"
  },
  {
    "code": "42.11.00",
    "description": "Costruzione di strade e autostrade",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.11.00"
    ],
    "descriptionEn": "Construction of roads and motorways"
  },
  {
    "code": "42.12.00",
    "description": "Costruzione di linee ferroviarie e metropolitane",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.12.00"
    ],
    "descriptionEn": "Construction of railways and underground railways"
  },
  {
    "code": "42.13.00",
    "description": "Costruzione di ponti e gallerie",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.13.00"
    ],
    "descriptionEn": "Construction of bridges and tunnels"
  },
  {
    "code": "42.21.00",
    "description": "Costruzione di opere di pubblica utilità per il trasporto dei fluidi",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.21.00"
    ],
    "descriptionEn": "Construction of utility projects for fluids"
  },
  {
    "code": "42.22.00",
    "description": "Costruzione di opere di pubblica utilità per l'energia elettrica e le telecomunicazioni",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.22.00"
    ],
    "descriptionEn": "Construction of utility projects for electricity and telecommunications"
  },
  {
    "code": "42.91.00",
    "description": "Costruzione di opere idrauliche",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "42.91.00"
    ],
    "descriptionEn": "Construction of water projects"
  },
  {
    "code": "42.99.00",
    "description": "Costruzione di altre opere di ingegneria civile n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "42.99.01",
      "42.99.09",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Construction of other civil engineering projects n.e.c."
  },
  {
    "code": "43.11.00",
    "description": "Demolizione",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.11.00"
    ],
    "descriptionEn": "Demolition"
  },
  {
    "code": "43.12.01",
    "description": "Preparazione del sito per scavi archeologici",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.12.00"
    ],
    "descriptionEn": "Site preparation for archaeological excavation"
  },
  {
    "code": "43.12.09",
    "description": "Altre attività di preparazione del cantiere edile",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.12.00"
    ],
    "descriptionEn": "Other site preparation activities"
  },
  {
    "code": "43.13.00",
    "description": "Trivellazioni e perforazioni",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.13.00"
    ],
    "descriptionEn": "Test drilling and boring"
  },
  {
    "code": "43.21.01",
    "description": "Installazione di impianti di illuminazione e fotovoltaici in edifici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.21.01",
      "43.21.02"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of lighting and photovoltaic systems on buildings"
  },
  {
    "code": "43.21.02",
    "description": "Installazione di cablaggi per telecomunicazioni e altre reti",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.21.02"
    ],
    "descriptionEn": "Installation of telecommunication wiring and other similar systems"
  },
  {
    "code": "43.21.03",
    "description": "Installazione di impianti di illuminazione stradale e di piste aeroportuali",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "43.21.03 P"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of street lighting and airport runway lighting"
  },
  {
    "code": "43.21.04",
    "description": "Installazione di insegne elettriche e luminarie per feste",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "43.21.03 P",
      "43.29.09 P"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of electrical signs and decorative lights"
  },
  {
    "code": "43.21.05",
    "description": "Installazione di impianti di illuminazione elettrica votiva e cimiteriale",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.21.01"
    ],
    "descriptionEn": "Installation of electrical votive and cemetery lighting systems"
  },
  {
    "code": "43.22.01",
    "description": "Installazione di impianti geotermici",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.01"
    ],
    "descriptionEn": "Installation of geothermal systems"
  },
  {
    "code": "43.22.02",
    "description": "Installazione di impianti di depurazione per piscine",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.04"
    ],
    "descriptionEn": "Installation of pool filter systems"
  },
  {
    "code": "43.22.03",
    "description": "Installazione di impianti di spegnimento di incendi",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.03"
    ],
    "descriptionEn": "Installation of fire sprinkler systems"
  },
  {
    "code": "43.22.04",
    "description": "Installazione di impianti di irrigazione per giardini",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.05"
    ],
    "descriptionEn": "Installation of lawn sprinkler systems"
  },
  {
    "code": "43.22.05",
    "description": "Installazione di altri impianti termo-idraulici",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.01"
    ],
    "descriptionEn": "Installation of other thermo-hydraulic plumbing systems"
  },
  {
    "code": "43.22.06",
    "description": "Installazione di impianti per la distribuzione del gas",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.22.02"
    ],
    "descriptionEn": "Installation of gas distribution systems"
  },
  {
    "code": "43.22.07",
    "description": "Installazione di impianti di riscaldamento e di condizionamento dell'aria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.22.01",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of heat and air-conditioning systems"
  },
  {
    "code": "43.23.00",
    "description": "Installazione di sistemi per l'isolamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.29.02",
      "43.39.09",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of insulation"
  },
  {
    "code": "43.24.01",
    "description": "Installazione di ascensori e scale mobili",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.29.01"
    ],
    "descriptionEn": "Installation of elevators and escalators"
  },
  {
    "code": "43.24.02",
    "description": "Installazione di insegne non elettriche",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "43.29.09 P"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Installation of non-electrical signs"
  },
  {
    "code": "43.24.09",
    "description": "Altri lavori di installazione edili n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "43.29.09 P"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Other construction installation n.e.c."
  },
  {
    "code": "43.31.01",
    "description": "Posa in opera di cartongesso",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.31.00"
    ],
    "descriptionEn": "Dry-walling of walls"
  },
  {
    "code": "43.31.02",
    "description": "Altri lavori di intonacatura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.02",
      "43.31.00",
      "43.39.09"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Other plastering activities"
  },
  {
    "code": "43.32.01",
    "description": "Posa in opera di porte blindate",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.32.01"
    ],
    "descriptionEn": "Installation of armoured doors"
  },
  {
    "code": "43.32.02",
    "description": "Posa in opera di porte non blindate, finestre, arredi, controsoffitti, pareti mobili e simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.02",
      "43.29.09 P",
      "43.32.02",
      "43.39.09"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Installation of non-armoured doors and windows, ceilings, movable partitions and other joinery installation"
  },
  {
    "code": "43.33.00",
    "description": "Rivestimento di pavimenti e di pareti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.02",
      "43.33.00",
      "43.39.09"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Floor and wall covering"
  },
  {
    "code": "43.34.01",
    "description": "Tinteggiatura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.02",
      "43.34.00",
      "43.39.09"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Painting"
  },
  {
    "code": "43.34.02",
    "description": "Posa in opera di vetri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "30.11.02",
      "43.34.00",
      "43.39.09"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Glazing"
  },
  {
    "code": "43.35.00",
    "description": "Altri lavori di completamento e finitura degli edifici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.32.01",
      "43.34.00",
      "43.39.09",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Other building completion and finishing"
  },
  {
    "code": "43.41.00",
    "description": "Realizzazione di coperture",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.91.00",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Roofing activities"
  },
  {
    "code": "43.42.00",
    "description": "Altri lavori di costruzione specializzati nella costruzione di edifici",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.99.09"
    ],
    "descriptionEn": "Other specialised construction activities in construction of buildings"
  },
  {
    "code": "43.50.00",
    "description": "Lavori di costruzione specializzati nell'ingegneria civile",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "42.11.00",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Specialised construction activities in civil engineering"
  },
  {
    "code": "43.60.00",
    "description": "Attività di servizi di intermediazione per servizi di costruzione specializzati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised construction services"
  },
  {
    "code": "43.91.00",
    "description": "Lavori di muratura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.39.01",
      "43.99.09"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Masonry and bricklaying activities"
  },
  {
    "code": "43.99.01",
    "description": "Noleggio di gru e altre attrezzature edili con operatore",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.99.02"
    ],
    "descriptionEn": "Rental of cranes and other building equipment with operator"
  },
  {
    "code": "43.99.02",
    "description": "Interventi su siti ed edifici storici e archeologici",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "41.20.00"
    ],
    "descriptionEn": "Activities on historical and archaeological sites and buildings"
  },
  {
    "code": "43.99.09",
    "description": "Altri lavori vari di costruzione specializzati n.c.a.",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "43.99.09"
    ],
    "descriptionEn": "Other various specialised construction activities n.e.c."
  },
  {
    "code": "46.11.01",
    "description": "Attività di intermediari del commercio all'ingrosso di materie prime agricole",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.11.01",
      "46.11.05",
      "46.11.06",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of agricultural raw materials"
  },
  {
    "code": "46.11.02",
    "description": "Attività di intermediari del commercio all'ingrosso di fiori e piante",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.11.02",
      "46.11.05",
      "46.11.06",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of flowers and plants"
  },
  {
    "code": "46.11.03",
    "description": "Attività di intermediari del commercio all'ingrosso di animali vivi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.11.03",
      "46.11.05",
      "46.11.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of live animals"
  },
  {
    "code": "46.11.04",
    "description": "Attività di intermediari del commercio all'ingrosso di materie prime tessili e semilavorati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.11.04",
      "46.11.05",
      "46.11.06",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of textile raw materials and semi-finished goods"
  },
  {
    "code": "46.12.01",
    "description": "Attività di intermediari del commercio all'ingrosso di combustibili liquidi e gassosi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.12.01",
      "46.12.06",
      "46.12.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of liquid and gaseous fuels"
  },
  {
    "code": "46.12.02",
    "description": "Attività di intermediari del commercio all'ingrosso di combustibili solidi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.12.02",
      "46.12.06",
      "46.12.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of solid fuels"
  },
  {
    "code": "46.12.03",
    "description": "Attività di intermediari del commercio all'ingrosso di minerali e metalli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.12.03",
      "46.12.06",
      "46.12.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of ores and metals"
  },
  {
    "code": "46.12.04",
    "description": "Attività di intermediari del commercio all'ingrosso di fertilizzanti e altri prodotti chimici per l'agricoltura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.12.05",
      "46.12.06",
      "46.12.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of fertilisers and agrochemical products"
  },
  {
    "code": "46.12.05",
    "description": "Attività di intermediari del commercio all'ingrosso di prodotti chimici per l'industria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.12.04",
      "46.12.06",
      "46.12.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of industrial chemicals"
  },
  {
    "code": "46.13.01",
    "description": "Attività di intermediari del commercio all'ingrosso di legname",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.13.01",
      "46.13.04",
      "46.13.05",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of timber"
  },
  {
    "code": "46.13.02",
    "description": "Attività di intermediari del commercio all'ingrosso di pitture, vernici e lacche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.13.02",
      "46.13.04",
      "46.13.05",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of paints, varnishes and lacquers"
  },
  {
    "code": "46.13.03",
    "description": "Attività di intermediari del commercio all'ingrosso di altri materiali da costruzione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.13.02",
      "46.13.03",
      "46.13.04",
      "46.13.05",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other building materials"
  },
  {
    "code": "46.14.01",
    "description": "Attività di intermediari del commercio all'ingrosso di macchine e attrezzature per l'industria e il commercio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.13.03",
      "46.14.01",
      "46.14.06",
      "46.14.07",
      "46.18.32",
      "46.18.34",
      "46.18.35",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of machinery and industrial equipment for use in industry and trade"
  },
  {
    "code": "46.14.02",
    "description": "Attività di intermediari del commercio all'ingrosso di macchine e attrezzature per l'edilizia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.14.02",
      "46.14.06",
      "46.14.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of machinery and industrial equipment for use in construction"
  },
  {
    "code": "46.14.03",
    "description": "Attività di intermediari del commercio all'ingrosso di macchine per ufficio, computer e apparecchiature per le comunicazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.14.03",
      "46.14.06",
      "46.14.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of office machinery, computers and communication equipment"
  },
  {
    "code": "46.14.04",
    "description": "Attività di intermediari del commercio all'ingrosso di attrezzature agricole",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.14.04",
      "46.14.06",
      "46.14.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of agricultural equipment"
  },
  {
    "code": "46.14.05",
    "description": "Attività di intermediari del commercio all'ingrosso di navi e aeromobili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.14.05",
      "46.14.06",
      "46.14.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of ships and aircraft"
  },
  {
    "code": "46.15.01",
    "description": "Attività di intermediari del commercio all'ingrosso di mobili in legno, metallo e materie plastiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.01",
      "46.15.06",
      "46.15.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of furniture made of wood, metal and plastic"
  },
  {
    "code": "46.15.02",
    "description": "Attività di intermediari del commercio all'ingrosso di altri mobili e oggetti di arredamento per la casa",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.05",
      "46.15.06",
      "46.15.07",
      "46.16.07",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of furniture made of other materials and of home furnishings"
  },
  {
    "code": "46.15.03",
    "description": "Attività di intermediari del commercio all'ingrosso di apparecchiature di riscaldamento, ventilazione e condizionamento domestico",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.13.03",
      "46.15.03",
      "46.15.06",
      "46.15.07",
      "46.18.21",
      "46.18.22",
      "46.18.23",
      "46.18.24",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of household heating, ventilation and air conditioning equipment"
  },
  {
    "code": "46.15.04",
    "description": "Attività di intermediari del commercio all'ingrosso di altri articoli per la casa",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.03",
      "46.15.05",
      "46.15.06",
      "46.15.07",
      "46.18.22",
      "46.18.23",
      "46.18.24",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other household goods"
  },
  {
    "code": "46.15.05",
    "description": "Attività di intermediari del commercio all'ingrosso di ferramenta",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.02",
      "46.15.06",
      "46.15.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of hardware and ironmongery"
  },
  {
    "code": "46.16.01",
    "description": "Attività di intermediari del commercio all'ingrosso di tessuti per l'abbigliamento e l'arredamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.03",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of apparel and furnishing fabrics"
  },
  {
    "code": "46.16.02",
    "description": "Attività di intermediari del commercio all'ingrosso di prodotti tessili per la casa e tappeti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.07",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of home textile goods and carpets"
  },
  {
    "code": "46.16.03",
    "description": "Attività di intermediari del commercio all'ingrosso di camicie, biancheria intima e articoli simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.04",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of shirts, underwear and similar products"
  },
  {
    "code": "46.16.04",
    "description": "Attività di intermediari del commercio all'ingrosso di altri articoli di abbigliamento e accessori per l'abbigliamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.01",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other clothing and clothing accessories"
  },
  {
    "code": "46.16.05",
    "description": "Attività di intermediari del commercio all'ingrosso di pellicce",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.02",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of fur"
  },
  {
    "code": "46.16.06",
    "description": "Attività di intermediari del commercio all'ingrosso di calzature",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.05",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of footwear"
  },
  {
    "code": "46.16.07",
    "description": "Attività di intermediari del commercio all'ingrosso di articoli in pelle e articoli da viaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.16.06",
      "46.16.08",
      "46.16.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of leather goods and travel accessories"
  },
  {
    "code": "46.17.01",
    "description": "Attività di intermediari del commercio all'ingrosso di frutta e ortaggi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.01",
      "46.17.07",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of fruit and vegetables"
  },
  {
    "code": "46.17.02",
    "description": "Attività di intermediari del commercio all'ingrosso di carne e prodotti a base di carne",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.02",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of meat and meat products"
  },
  {
    "code": "46.17.03",
    "description": "Attività di intermediari del commercio all'ingrosso di pesce e prodotti a base di pesce",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.06",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of fish and fish products"
  },
  {
    "code": "46.17.04",
    "description": "Attività di intermediari del commercio all'ingrosso di latte e prodotti lattiero-caseari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.03",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of milk and dairy products"
  },
  {
    "code": "46.17.05",
    "description": "Attività di intermediari del commercio all'ingrosso di oli e grassi alimentari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.04",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of edible oils and fats"
  },
  {
    "code": "46.17.06",
    "description": "Attività di intermediari del commercio all'ingrosso di bevande",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.05",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of beverages"
  },
  {
    "code": "46.17.07",
    "description": "Attività di intermediari del commercio all'ingrosso di altri prodotti alimentari e tabacchi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.17.07",
      "46.17.08",
      "46.17.09",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other food and tobacco"
  },
  {
    "code": "46.18.11",
    "description": "Attività di intermediari del commercio all'ingrosso di prodotti farmaceutici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.31",
      "46.18.34",
      "46.18.35",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of pharmaceutical goods"
  },
  {
    "code": "46.18.12",
    "description": "Attività di intermediari del commercio all'ingrosso di articoli medicali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.32",
      "46.18.34",
      "46.18.35",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of medical goods"
  },
  {
    "code": "46.18.13",
    "description": "Attività di intermediari del commercio all'ingrosso di profumi e articoli di profumeria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.33",
      "46.18.34",
      "46.18.35",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of perfumery and toilet articles"
  },
  {
    "code": "46.18.14",
    "description": "Attività di intermediari del commercio all'ingrosso di prodotti per la pulizia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.94",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of cleaning materials"
  },
  {
    "code": "46.18.21",
    "description": "Attività di intermediari del commercio all'ingrosso di giochi e giocattoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.95",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of games and toys"
  },
  {
    "code": "46.18.22",
    "description": "Attività di intermediari del commercio all'ingrosso di biciclette",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.91",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of bicycles"
  },
  {
    "code": "46.18.23",
    "description": "Attività di intermediari del commercio all'ingrosso di altre attrezzature sportive",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.91",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other sports goods"
  },
  {
    "code": "46.18.24",
    "description": "Attività di intermediari del commercio all'ingrosso di orologi e gioielli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.92",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of watches, clocks and jewellery"
  },
  {
    "code": "46.18.25",
    "description": "Attività di intermediari del commercio all'ingrosso di oggetti di bigiotteria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.96",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of imitation jewellery"
  },
  {
    "code": "46.18.26",
    "description": "Attività di intermediari del commercio all'ingrosso di apparecchiature fotografiche e strumenti ottici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.93",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of photographic and optical equipment"
  },
  {
    "code": "46.18.31",
    "description": "Attività di intermediari del commercio all'ingrosso di libri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.12",
      "46.18.13",
      "46.18.14",
      "82.99.20",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of books"
  },
  {
    "code": "46.18.32",
    "description": "Attività di intermediari del commercio all'ingrosso di giornali e riviste",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.12",
      "46.18.13",
      "46.18.14",
      "82.99.20",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of newspapers and magazines"
  },
  {
    "code": "46.18.33",
    "description": "Attività di intermediari del commercio all'ingrosso di articoli di cancelleria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.11",
      "46.18.13",
      "46.18.14",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of stationery"
  },
  {
    "code": "46.18.41",
    "description": "Attività di intermediari del commercio all'ingrosso di automobili e autoveicoli leggeri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.11.01",
      "45.11.02",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of cars and light motor vehicles"
  },
  {
    "code": "46.18.42",
    "description": "Attività di intermediari del commercio all'ingrosso di altri autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.19.02",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other motor vehicles"
  },
  {
    "code": "46.18.43",
    "description": "Attività di intermediari del commercio all'ingrosso di parti e accessori di autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.31.02",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of parts and accessories for motor vehicles"
  },
  {
    "code": "46.18.44",
    "description": "Attività di intermediari del commercio all'ingrosso di motocicli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.40.12",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of motorcycles"
  },
  {
    "code": "46.18.45",
    "description": "Attività di intermediari del commercio all'ingrosso di parti e accessori di motocicli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.40.22",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of parts and accessories for motorcycles"
  },
  {
    "code": "46.18.46",
    "description": "Attività di intermediari del commercio all'ingrosso di materiale rotabile e di parti e accessori per materiale rotabile",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.97",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of rolling stock and parts and accessories for rolling stock"
  },
  {
    "code": "46.18.50",
    "description": "Attività di intermediari del commercio all'ingrosso di apparecchiature audio e video",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.21",
      "46.18.23",
      "46.18.24",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of audio and video equipment"
  },
  {
    "code": "46.18.91",
    "description": "Attività di intermediari del commercio all'ingrosso di rifiuti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "39.00.09",
      "46.18.97",
      "46.18.98",
      "46.18.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of waste"
  },
  {
    "code": "46.18.92",
    "description": "Attività di intermediari del commercio all'ingrosso di rivestimenti per pareti e per pavimenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.04",
      "46.15.06",
      "46.15.07",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of wall and floor coverings"
  },
  {
    "code": "46.18.93",
    "description": "Attività di intermediari del commercio all'ingrosso di strumenti musicali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.18.97",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of musical instruments"
  },
  {
    "code": "46.18.99",
    "description": "Attività di intermediari del commercio all'ingrosso di altri prodotti specifici vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.15.05",
      "46.15.06",
      "46.15.07",
      "46.18.94",
      "46.18.97",
      "46.18.98",
      "46.18.99",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in the wholesale of other various particular products n.e.c."
  },
  {
    "code": "46.19.00",
    "description": "Attività di intermediari del commercio all'ingrosso non specializzato",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.19.01",
      "46.19.02",
      "46.19.03",
      "46.19.04",
      "82.99.99"
    ],
    "candidatePercentages": [
      62,
      67
    ],
    "descriptionEn": "Activities of agents involved in non-specialised wholesale"
  },
  {
    "code": "46.21.10",
    "description": "Commercio all'ingrosso di cereali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.21.10"
    ],
    "descriptionEn": "Wholesale of grains"
  },
  {
    "code": "46.21.21",
    "description": "Commercio all'ingrosso di tabacco grezzo",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.21.21"
    ],
    "descriptionEn": "Wholesale of unmanufactured tobacco"
  },
  {
    "code": "46.21.22",
    "description": "Commercio all'ingrosso di sementi e alimenti per il bestiame",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.21.22"
    ],
    "descriptionEn": "Wholesale of seeds and animal feeds"
  },
  {
    "code": "46.22.00",
    "description": "Commercio all'ingrosso di fiori e piante",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.22.00"
    ],
    "descriptionEn": "Wholesale of flowers and plants"
  },
  {
    "code": "46.23.00",
    "description": "Commercio all'ingrosso di animali vivi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.23.00"
    ],
    "descriptionEn": "Wholesale of live animals"
  },
  {
    "code": "46.24.01",
    "description": "Commercio all'ingrosso di pelli per pellicceria",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.24.20"
    ],
    "descriptionEn": "Wholesale of fur skins"
  },
  {
    "code": "46.24.02",
    "description": "Commercio all'ingrosso di pelli non per pellicceria e cuoio",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.24.10"
    ],
    "descriptionEn": "Wholesale of other hides and leather, other than fur skins"
  },
  {
    "code": "46.31.10",
    "description": "Commercio all'ingrosso di frutta e ortaggi freschi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.31.10"
    ],
    "descriptionEn": "Wholesale of fresh fruit and vegetables"
  },
  {
    "code": "46.31.20",
    "description": "Commercio all'ingrosso di frutta e ortaggi conservati o surgelati",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.31.20"
    ],
    "descriptionEn": "Wholesale of preserved or frozen fruit and vegetables"
  },
  {
    "code": "46.32.11",
    "description": "Commercio all'ingrosso di carni fresche",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.32.10"
    ],
    "descriptionEn": "Wholesale of fresh meat"
  },
  {
    "code": "46.32.12",
    "description": "Commercio all'ingrosso di carni conservate o surgelate",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.32.10"
    ],
    "descriptionEn": "Wholesale of frozen or preserved meat"
  },
  {
    "code": "46.32.20",
    "description": "Commercio all'ingrosso di salumi e di altri prodotti a base di carne",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.32.20"
    ],
    "descriptionEn": "Wholesale of charcuterie and other meat products"
  },
  {
    "code": "46.32.31",
    "description": "Commercio all'ingrosso di pesci freschi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.38.10"
    ],
    "descriptionEn": "Wholesale of fresh fish"
  },
  {
    "code": "46.32.32",
    "description": "Commercio all'ingrosso di pesci conservati o surgelati e di prodotti a base di pesce",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.38.20"
    ],
    "descriptionEn": "Wholesale of preserved or frozen fish and fish products"
  },
  {
    "code": "46.33.10",
    "description": "Commercio all'ingrosso di prodotti lattiero-caseari e uova",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.33.10",
      "46.36.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of dairy products and eggs"
  },
  {
    "code": "46.33.20",
    "description": "Commercio all'ingrosso di oli e grassi alimentari",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.33.20"
    ],
    "descriptionEn": "Wholesale of edible oils and fats"
  },
  {
    "code": "46.34.10",
    "description": "Commercio all'ingrosso di bevande alcoliche",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.34.10"
    ],
    "descriptionEn": "Wholesale of alcoholic beverages"
  },
  {
    "code": "46.34.20",
    "description": "Commercio all'ingrosso di bevande analcoliche",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.34.20"
    ],
    "descriptionEn": "Wholesale of non-alcoholic beverages"
  },
  {
    "code": "46.35.01",
    "description": "Commercio all'ingrosso di sigarette elettroniche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.35.00",
      "46.49.90"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of electronic cigarettes"
  },
  {
    "code": "46.35.09",
    "description": "Commercio all'ingrosso di prodotti del tabacco n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.35.00",
      "46.49.90"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of tobacco products n.e.c."
  },
  {
    "code": "46.36.00",
    "description": "Commercio all'ingrosso di zucchero, cioccolato e dolciumi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.36.00"
    ],
    "descriptionEn": "Wholesale of sugar, chocolate and sugar confectionery"
  },
  {
    "code": "46.37.01",
    "description": "Commercio all'ingrosso di caffè",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.37.01"
    ],
    "descriptionEn": "Wholesale of coffee"
  },
  {
    "code": "46.37.02",
    "description": "Commercio all'ingrosso di tè, cacao e spezie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.37.02"
    ],
    "descriptionEn": "Wholesale of tea, cocoa and spices"
  },
  {
    "code": "46.38.00",
    "description": "Commercio all'ingrosso di altri prodotti alimentari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.38.30",
      "46.38.90"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other food"
  },
  {
    "code": "46.39.00",
    "description": "Commercio all'ingrosso non specializzato di prodotti alimentari, bevande e tabacchi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.39.10",
      "46.39.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Non-specialised wholesale of food, beverages and tobacco"
  },
  {
    "code": "46.41.10",
    "description": "Commercio all'ingrosso di tessuti",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.41.10"
    ],
    "descriptionEn": "Wholesale of fabrics"
  },
  {
    "code": "46.41.20",
    "description": "Commercio all'ingrosso di filati e articoli di merceria",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.41.20"
    ],
    "descriptionEn": "Wholesale of yarn and haberdashery"
  },
  {
    "code": "46.41.90",
    "description": "Commercio all'ingrosso di altri prodotti tessili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.41.90"
    ],
    "descriptionEn": "Wholesale of other textiles"
  },
  {
    "code": "46.42.10",
    "description": "Commercio all'ingrosso di abbigliamento e di accessori per l'abbigliamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.42.10",
      "46.42.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of clothing and clothing accessories"
  },
  {
    "code": "46.42.20",
    "description": "Commercio all'ingrosso di articoli in pelliccia",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.42.20"
    ],
    "descriptionEn": "Wholesale of fur articles"
  },
  {
    "code": "46.42.30",
    "description": "Commercio all'ingrosso di calzature",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.42.40",
      "46.69.94"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of footwear"
  },
  {
    "code": "46.43.10",
    "description": "Commercio all'ingrosso di articoli per fotografia e ottica",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.43.30"
    ],
    "descriptionEn": "Wholesale of photographic and optical goods"
  },
  {
    "code": "46.43.20",
    "description": "Commercio all'ingrosso di apparecchiature radiotelevisive",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.43.10"
    ],
    "descriptionEn": "Wholesale of radio and television equipment"
  },
  {
    "code": "46.43.30",
    "description": "Commercio all'ingrosso di altri elettrodomestici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.43.10",
      "46.47.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other electrical household appliances"
  },
  {
    "code": "46.44.10",
    "description": "Commercio all'ingrosso di articoli di porcellana",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.44.20"
    ],
    "descriptionEn": "Wholesale of chinaware"
  },
  {
    "code": "46.44.20",
    "description": "Commercio all'ingrosso di articoli di vetro",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.44.10"
    ],
    "descriptionEn": "Wholesale of glassware"
  },
  {
    "code": "46.44.30",
    "description": "Commercio all'ingrosso di altri utensili per la casa, stoviglie e vasellame",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.44.40"
    ],
    "descriptionEn": "Wholesale of other household utensils, crockery and pottery"
  },
  {
    "code": "46.44.40",
    "description": "Commercio all'ingrosso di prodotti per la pulizia",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.44.30"
    ],
    "descriptionEn": "Wholesale of cleaning materials"
  },
  {
    "code": "46.45.00",
    "description": "Commercio all'ingrosso di profumi e cosmetici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.45.00"
    ],
    "descriptionEn": "Wholesale of perfume and cosmetics"
  },
  {
    "code": "46.46.10",
    "description": "Commercio all'ingrosso di prodotti farmaceutici di base e di preparati farmaceutici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.46.10"
    ],
    "descriptionEn": "Wholesale of basic pharmaceutical products and pharmaceutical preparations"
  },
  {
    "code": "46.46.20",
    "description": "Commercio all'ingrosso di rimedi erboristici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.21.22",
      "46.46.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of herbal remedies"
  },
  {
    "code": "46.46.31",
    "description": "Commercio all'ingrosso di occhiali e lenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.43.30",
      "46.46.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of glasses, sunglasses and lenses"
  },
  {
    "code": "46.46.39",
    "description": "Commercio all'ingrosso di prodotti medicali e ortopedici n.c.a.",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.46.30"
    ],
    "descriptionEn": "Wholesale of medical and orthopaedic goods n.e.c."
  },
  {
    "code": "46.47.10",
    "description": "Commercio all'ingrosso di mobili per la casa, l'ufficio e i negozi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.41.90",
      "46.47.10",
      "46.65.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of household, office and shop furniture"
  },
  {
    "code": "46.47.20",
    "description": "Commercio all'ingrosso di tappeti per la casa, l'ufficio e i negozi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.47.20"
    ],
    "descriptionEn": "Wholesale of household, office and shop carpets"
  },
  {
    "code": "46.47.30",
    "description": "Commercio all'ingrosso di articoli per l'illuminazione per la casa, l'ufficio e i negozi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.47.30"
    ],
    "descriptionEn": "Wholesale of household, office and shop lighting equipment"
  },
  {
    "code": "46.48.00",
    "description": "Commercio all'ingrosso di orologi e di gioielleria",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.48.00"
    ],
    "descriptionEn": "Wholesale of watches and jewellery"
  },
  {
    "code": "46.49.10",
    "description": "Commercio all'ingrosso di carta, cartone e articoli di cartoleria",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.10"
    ],
    "descriptionEn": "Wholesale of paper, paperboard and stationery"
  },
  {
    "code": "46.49.21",
    "description": "Commercio all'ingrosso di libri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.49.20",
      "82.99.20"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Wholesale of books"
  },
  {
    "code": "46.49.22",
    "description": "Commercio all'ingrosso di riviste e giornali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.49.20",
      "82.99.20"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Wholesale of magazines and newspapers"
  },
  {
    "code": "46.49.30",
    "description": "Commercio all'ingrosso di giochi, giocattoli e attrezzature per bambini",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.30"
    ],
    "descriptionEn": "Wholesale of games, toys and baby equipment"
  },
  {
    "code": "46.49.41",
    "description": "Commercio all'ingrosso di biciclette",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.40"
    ],
    "descriptionEn": "Wholesale of bicycles"
  },
  {
    "code": "46.49.49",
    "description": "Commercio all'ingrosso di altre attrezzature e articoli sportivi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.49.40",
      "46.73.29"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other sports goods"
  },
  {
    "code": "46.49.50",
    "description": "Commercio all'ingrosso di articoli in pelle e articoli da viaggio",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.50"
    ],
    "descriptionEn": "Wholesale of leather goods and travel accessories"
  },
  {
    "code": "46.49.91",
    "description": "Commercio all'ingrosso di articoli promozionali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.90"
    ],
    "descriptionEn": "Wholesale in promotional items"
  },
  {
    "code": "46.49.92",
    "description": "Commercio all'ingrosso di bomboniere",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.49.90"
    ],
    "descriptionEn": "Wholesale of party favours"
  },
  {
    "code": "46.49.99",
    "description": "Commercio all'ingrosso di altri beni di consumo vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.43.20",
      "46.44.40",
      "46.49.90"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other various household goods n.e.c."
  },
  {
    "code": "46.50.10",
    "description": "Commercio all'ingrosso di computer, unità periferiche e software",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.51.00"
    ],
    "descriptionEn": "Wholesale of computers, computer peripheral equipment and software"
  },
  {
    "code": "46.50.20",
    "description": "Commercio all'ingrosso di apparecchiature per telecomunicazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.52.01",
      "46.52.02",
      "46.52.09"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of telephone and communication equipment"
  },
  {
    "code": "46.50.30",
    "description": "Commercio all'ingrosso di altre macchine e attrezzature per ufficio",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.66.00"
    ],
    "descriptionEn": "Wholesale of other office machinery and equipment"
  },
  {
    "code": "46.61.00",
    "description": "Commercio all'ingrosso di macchinari, attrezzature e forniture agricole",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.61.00"
    ],
    "descriptionEn": "Wholesale of agricultural machinery, equipment and supplies"
  },
  {
    "code": "46.62.00",
    "description": "Commercio all'ingrosso di macchine utensili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.62.00"
    ],
    "descriptionEn": "Wholesale of machine tools"
  },
  {
    "code": "46.63.00",
    "description": "Commercio all'ingrosso di macchinari per l'estrazione, l'edilizia e l'ingegneria civile",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.63.00"
    ],
    "descriptionEn": "Wholesale of mining, construction and civil engineering machinery"
  },
  {
    "code": "46.64.11",
    "description": "Commercio all'ingrosso di navi e imbarcazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.69.11",
      "46.69.19"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of ships and boats"
  },
  {
    "code": "46.64.19",
    "description": "Commercio all'ingrosso di altri mezzi di trasporto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.19"
    ],
    "descriptionEn": "Wholesale of other transport equipment"
  },
  {
    "code": "46.64.20",
    "description": "Commercio all'ingrosso di materiale elettrico per impianti industriali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.20"
    ],
    "descriptionEn": "Wholesale of electrical equipment for industrial installations"
  },
  {
    "code": "46.64.30",
    "description": "Commercio all'ingrosso di attrezzature per parrucchieri, palestre, solarium e centri estetici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.30"
    ],
    "descriptionEn": "Wholesale of equipment for hairdressers, gyms, solariums and beauty centres"
  },
  {
    "code": "46.64.40",
    "description": "Commercio all'ingrosso di macchine tessili, per la lavorazione delle pelli e del cuoio, per lavanderie e stirerie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.64.00"
    ],
    "descriptionEn": "Wholesale of textile, leather and laundry machinery"
  },
  {
    "code": "46.64.51",
    "description": "Commercio all'ingrosso di macchine e attrezzature per ristoranti e bar",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.99"
    ],
    "descriptionEn": "Wholesale of machinery and equipment for restaurants and bars"
  },
  {
    "code": "46.64.59",
    "description": "Commercio all'ingrosso di altri macchinari per l'industria alimentare e delle bevande",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.99"
    ],
    "descriptionEn": "Wholesale of other machinery for the food and beverages industry"
  },
  {
    "code": "46.64.60",
    "description": "Commercio all'ingrosso di macchinari e attrezzature per la pulizia",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.99"
    ],
    "descriptionEn": "Wholesale of cleaning machines"
  },
  {
    "code": "46.64.91",
    "description": "Commercio all'ingrosso di strumenti e apparecchiature di misurazione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.69.91",
      "46.69.92"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of measuring instruments and equipment"
  },
  {
    "code": "46.64.92",
    "description": "Commercio all'ingrosso di attrazioni per parchi divertimento e parchi tematici e videogiochi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.69.93"
    ],
    "descriptionEn": "Wholesale of attractions for amusement and theme parks and video game machines"
  },
  {
    "code": "46.64.99",
    "description": "Commercio all'ingrosso di altri macchinari e attrezzature varie n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.43.10",
      "46.69.94",
      "46.69.99"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other various machinery and equipment n.e.c."
  },
  {
    "code": "46.71.10",
    "description": "Commercio all'ingrosso di automobili e autoveicoli leggeri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.11.01",
      "45.19.01"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of cars and light motor vehicles"
  },
  {
    "code": "46.71.20",
    "description": "Commercio all'ingrosso di altri autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.19.01"
    ],
    "descriptionEn": "Wholesale of other motor vehicles"
  },
  {
    "code": "46.72.00",
    "description": "Commercio all'ingrosso di parti e accessori di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.31.01"
    ],
    "descriptionEn": "Wholesale of motor vehicle parts and accessories"
  },
  {
    "code": "46.73.10",
    "description": "Commercio all'ingrosso di motocicli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.40.11"
    ],
    "descriptionEn": "Wholesale of motorcycles"
  },
  {
    "code": "46.73.20",
    "description": "Commercio all'ingrosso di parti e accessori di motocicli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.40.21"
    ],
    "descriptionEn": "Wholesale of motorcycles parts and accessories"
  },
  {
    "code": "46.81.00",
    "description": "Commercio all'ingrosso di combustibili solidi, liquidi, gassosi e di prodotti derivati",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.71.00"
    ],
    "descriptionEn": "Wholesale of solid, liquid and gaseous fuels and related products"
  },
  {
    "code": "46.82.10",
    "description": "Commercio all'ingrosso di metalli e minerali metalliferi ferrosi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.72.10"
    ],
    "descriptionEn": "Wholesale of ferrous metals and ferrous metal ores"
  },
  {
    "code": "46.82.21",
    "description": "Attività di compro oro",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.72.20"
    ],
    "descriptionEn": "Cash-for-gold wholesale activities"
  },
  {
    "code": "46.82.29",
    "description": "Commercio all'ingrosso di altri metalli e minerali metalliferi non ferrosi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.72.10",
      "46.72.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other non-ferrous metals and non-ferrous metal ores"
  },
  {
    "code": "46.83.10",
    "description": "Commercio all'ingrosso di legname",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.73.10"
    ],
    "descriptionEn": "Wholesale of wood"
  },
  {
    "code": "46.83.21",
    "description": "Commercio all'ingrosso di pitture, vernici e lacche",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.73.40"
    ],
    "descriptionEn": "Wholesale of paints, varnishes and lacquers"
  },
  {
    "code": "46.83.22",
    "description": "Commercio all'ingrosso di carta da parati e rivestimenti per pavimenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.73.21",
      "46.73.22",
      "46.73.40"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale wallpaper and floor coverings"
  },
  {
    "code": "46.83.23",
    "description": "Commercio all'ingrosso di porte, finestre e persiane",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.73.23"
    ],
    "descriptionEn": "Wholesale of doors, windows and shutters"
  },
  {
    "code": "46.83.29",
    "description": "Commercio all'ingrosso di altri materiali da costruzione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "46.63.00",
      "46.73.29",
      "46.73.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Wholesale of other construction materials"
  },
  {
    "code": "46.83.30",
    "description": "Commercio all'ingrosso di articoli igienico-sanitari",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.73.22"
    ],
    "descriptionEn": "Wholesale of sanitary equipment"
  },
  {
    "code": "46.84.10",
    "description": "Commercio all'ingrosso di ferramenta",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.74.10"
    ],
    "descriptionEn": "Wholesale of hardware equipment and supplies"
  },
  {
    "code": "46.84.20",
    "description": "Commercio all'ingrosso di apparecchi e accessori per impianti idraulici e di riscaldamento",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.74.20"
    ],
    "descriptionEn": "Wholesale of plumbing and heating equipment and supplies"
  },
  {
    "code": "46.85.01",
    "description": "Commercio all'ingrosso di fertilizzanti e altri prodotti chimici per l'agricoltura",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.75.01"
    ],
    "descriptionEn": "Wholesale of fertilisers and agrochemical products"
  },
  {
    "code": "46.85.02",
    "description": "Commercio all'ingrosso di liquidi per inalazione per sigarette elettroniche",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.75.02"
    ],
    "descriptionEn": "Wholesale of e-liquids for electronic cigarettes"
  },
  {
    "code": "46.85.09",
    "description": "Commercio all'ingrosso di altri prodotti chimici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.75.02"
    ],
    "descriptionEn": "Wholesale of other chemical products"
  },
  {
    "code": "46.86.10",
    "description": "Commercio all'ingrosso di materie plastiche in forme primarie e gomma",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.76.20"
    ],
    "descriptionEn": "Wholesale of plastic materials in primary forms and rubber"
  },
  {
    "code": "46.86.20",
    "description": "Commercio all'ingrosso di fibre tessili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.76.10"
    ],
    "descriptionEn": "Wholesale of textile fibres"
  },
  {
    "code": "46.86.30",
    "description": "Commercio all'ingrosso di articoli per imballaggio",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.76.30"
    ],
    "descriptionEn": "Wholesale of packaging articles"
  },
  {
    "code": "46.86.90",
    "description": "Commercio all'ingrosso di altri prodotti intermedi n.c.a.",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.76.90"
    ],
    "descriptionEn": "Wholesale of other intermediate products n.e.c."
  },
  {
    "code": "46.87.10",
    "description": "Commercio all'ingrosso di rottami e cascami metallici",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.77.10"
    ],
    "descriptionEn": "Wholesale of metal waste and scrap"
  },
  {
    "code": "46.87.90",
    "description": "Commercio all'ingrosso di altri rottami e cascami",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.77.20"
    ],
    "descriptionEn": "Wholesale of other waste and scrap"
  },
  {
    "code": "46.89.00",
    "description": "Commercio all'ingrosso specializzato di altri prodotti n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "descriptionEn": "Other specialised wholesale n.e.c."
  },
  {
    "code": "46.90.00",
    "description": "Commercio all'ingrosso non specializzato",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "46.90.00"
    ],
    "descriptionEn": "Non-specialised wholesale trade"
  },
  {
    "code": "47.11.01",
    "description": "Commercio al dettaglio non specializzato con prevalenza di prodotti alimentari surgelati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.11.50",
      "47.81.01",
      "47.81.02",
      "47.81.03",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Non-specialised retail sale of predominately frozen food"
  },
  {
    "code": "47.11.02",
    "description": "Commercio al dettaglio non specializzato con prevalenza di altri prodotti alimentari, bevande o tabacchi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.11.10",
      "47.11.20",
      "47.11.30",
      "47.11.40",
      "47.81.01",
      "47.81.02",
      "47.81.03",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Non-specialised retail sale of predominately non-frozen food, beverages and tobacco"
  },
  {
    "code": "47.12.10",
    "description": "Commercio al dettaglio non specializzato con prevalenza di apparecchiature informatiche ed elettrodomestici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.20",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Non-specialised retail sale of predominately information equipment and electrical household appliances"
  },
  {
    "code": "47.12.20",
    "description": "Commercio al dettaglio non specializzato con prevalenza di mobili e articoli per uso domestico",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.90",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Non-specialised retail sale of predominately furniture and household goods"
  },
  {
    "code": "47.12.30",
    "description": "Commercio al dettaglio non specializzato con prevalenza di ferramenta, materiali da costruzione e piante",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.90",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Non-specialised retail sale of predominately hardware, building materials and plants"
  },
  {
    "code": "47.12.40",
    "description": "Commercio al dettaglio non specializzato con prevalenza di cosmetici, articoli di profumeria e detersivi, articoli di cancelleria e giochi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.90",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Non-specialised retail sale of predominately cosmetic articles, toilet articles and detergents, stationery and games"
  },
  {
    "code": "47.12.50",
    "description": "Commercio al dettaglio non specializzato con prevalenza di articoli di abbigliamento e calzature",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.90",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Non-specialised retail sale of predominately clothing and footwear"
  },
  {
    "code": "47.12.90",
    "description": "Commercio al dettaglio non specializzato di altri prodotti n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.10",
      "47.19.90",
      "47.82.01",
      "47.82.02",
      "47.89.01",
      "47.89.02",
      "47.89.03",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Other non-specialised retail sale n.e.c."
  },
  {
    "code": "47.21.01",
    "description": "Commercio al dettaglio di frutta e verdura fresca",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.21.01",
      "47.81.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of fresh fruit and vegetables"
  },
  {
    "code": "47.21.02",
    "description": "Commercio al dettaglio di frutta e verdura secca e conservata",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.21.02",
      "47.81.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of dried and preserved fruit and vegetables"
  },
  {
    "code": "47.22.00",
    "description": "Commercio al dettaglio di carne e di prodotti a base di carne",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.22.00",
      "47.29.90",
      "47.81.03",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of meat and meat products"
  },
  {
    "code": "47.23.00",
    "description": "Commercio al dettaglio di pesce, crostacei e molluschi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.23.00",
      "47.81.02",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of fish, crustaceans and molluscs"
  },
  {
    "code": "47.24.10",
    "description": "Commercio al dettaglio di pane",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.24.10",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of bread"
  },
  {
    "code": "47.24.20",
    "description": "Commercio al dettaglio di pasticceria e dolciumi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.24.20",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of cake and confectionery"
  },
  {
    "code": "47.25.00",
    "description": "Commercio al dettaglio di bevande",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.25.00",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of beverages"
  },
  {
    "code": "47.26.01",
    "description": "Commercio al dettaglio di tabacco in qualsiasi forma",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.26.00",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of tobacco in any form"
  },
  {
    "code": "47.26.02",
    "description": "Commercio al dettaglio di sigarette elettroniche e di liquidi per inalazione per sigarette elettroniche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.26.00",
      "47.78.34",
      "47.81.09",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of electronic cigarettes and e-liquids"
  },
  {
    "code": "47.26.09",
    "description": "Commercio al dettaglio di altri accessori per fumatori",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.26.00",
      "47.78.34",
      "47.81.09",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other smoking accessories"
  },
  {
    "code": "47.27.10",
    "description": "Commercio al dettaglio di latte e prodotti lattiero-caseari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.29.10",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of milk and dairy products"
  },
  {
    "code": "47.27.20",
    "description": "Commercio al dettaglio di caffè",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.29.20",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of coffee"
  },
  {
    "code": "47.27.30",
    "description": "Commercio al dettaglio di integratori alimentari e prodotti dietetici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.29.30",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of food supplements and dietetic products"
  },
  {
    "code": "47.27.90",
    "description": "Commercio al dettaglio di altri prodotti alimentari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.29.90",
      "47.81.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of other food n.e.c."
  },
  {
    "code": "47.30.00",
    "description": "Commercio al dettaglio di carburanti per autotrazione",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Wholesale and retail trade",
    "legacyCodes": [
      "47.30.00"
    ],
    "descriptionEn": "Retail sale of automotive fuel"
  },
  {
    "code": "47.40.10",
    "description": "Commercio al dettaglio di computer, unità periferiche e software",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.41.00",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of computers, peripheral equipment and software"
  },
  {
    "code": "47.40.20",
    "description": "Commercio al dettaglio di apparecchiature per telecomunicazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.42.00",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of telephone and communication equipment"
  },
  {
    "code": "47.40.30",
    "description": "Commercio al dettaglio di apparecchiature radiotelevisive",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.43.00",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of audio and video equipment"
  },
  {
    "code": "47.51.10",
    "description": "Commercio al dettaglio di tessuti per abbigliamento e arredamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.51.10",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of apparel and furnishing type fabrics"
  },
  {
    "code": "47.51.20",
    "description": "Commercio al dettaglio di filati per maglieria e merceria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.51.20",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of yarn and haberdashery"
  },
  {
    "code": "47.52.10",
    "description": "Commercio al dettaglio di ferramenta, vernici, vetro e materiale elettrico e termoidraulico",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.10",
      "47.59.50",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of hardware, paints, glass, electrical and plumbing material and equipment"
  },
  {
    "code": "47.52.20",
    "description": "Commercio al dettaglio di articoli igienico-sanitari e per riscaldamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.20",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of sanitary and heating equipment"
  },
  {
    "code": "47.52.31",
    "description": "Commercio al dettaglio di porte e finestre",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.30",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of doors and windows"
  },
  {
    "code": "47.52.32",
    "description": "Commercio al dettaglio di altri materiali da costruzione, mattoni e piastrelle n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.30",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other building material, bricks and tiles n.e.c."
  },
  {
    "code": "47.52.40",
    "description": "Commercio al dettaglio di attrezzature per il giardinaggio e la paesaggistica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.40",
      "47.89.02",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of garden and landscaping equipment"
  },
  {
    "code": "47.53.11",
    "description": "Commercio al dettaglio di tappeti e moquette",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.53.12",
      "47.53.20",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of carpets and rugs"
  },
  {
    "code": "47.53.12",
    "description": "Commercio al dettaglio di tende",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.53.11",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail trade of curtains and net curtains"
  },
  {
    "code": "47.53.20",
    "description": "Commercio al dettaglio di rivestimenti per pareti e pavimenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.53.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of wall and floor coverings"
  },
  {
    "code": "47.54.00",
    "description": "Commercio al dettaglio di elettrodomestici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.54.00",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of electrical household appliances"
  },
  {
    "code": "47.55.10",
    "description": "Commercio al dettaglio di mobili per la casa",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.59.10",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of household furniture"
  },
  {
    "code": "47.55.20",
    "description": "Commercio al dettaglio di altri mobili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.10",
      "47.78.33",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other furniture"
  },
  {
    "code": "47.55.30",
    "description": "Commercio al dettaglio di articoli per l'illuminazione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.59.30",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of lighting equipment"
  },
  {
    "code": "47.55.40",
    "description": "Commercio al dettaglio di articoli per la tavola e la cucina",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.59.20",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of tableware and kitchenware"
  },
  {
    "code": "47.55.90",
    "description": "Commercio al dettaglio di attrezzature per bambini e altri articoli per la casa",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.59.20",
      "47.59.40",
      "47.59.91",
      "47.59.99",
      "47.65.00",
      "47.89.05",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of baby equipment and other household goods"
  },
  {
    "code": "47.61.00",
    "description": "Commercio al dettaglio di libri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.61.00",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of books"
  },
  {
    "code": "47.62.10",
    "description": "Commercio al dettaglio di giornali e altre pubblicazioni periodiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.62.10",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of newspapers, and other periodical publications"
  },
  {
    "code": "47.62.20",
    "description": "Commercio al dettaglio di articoli di cancelleria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.62.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of stationery"
  },
  {
    "code": "47.63.10",
    "description": "Commercio al dettaglio di imbarcazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.64.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of boats"
  },
  {
    "code": "47.63.21",
    "description": "Commercio al dettaglio di biciclette",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.64.10",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail of bicycles"
  },
  {
    "code": "47.63.29",
    "description": "Commercio al dettaglio di altre attrezzature sportive",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.64.10",
      "47.78.50",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail of other sporting equipment"
  },
  {
    "code": "47.64.00",
    "description": "Commercio al dettaglio di giochi e giocattoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.65.00",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of games and toys"
  },
  {
    "code": "47.69.11",
    "description": "Commercio al dettaglio di supporti registrati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.63.00",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of recorded media"
  },
  {
    "code": "47.69.12",
    "description": "Commercio al dettaglio di strumenti musicali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.59.60",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of musical instruments"
  },
  {
    "code": "47.69.20",
    "description": "Commercio al dettaglio di articoli di filatelia, numismatica e da collezionismo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.31",
      "47.78.91",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of philately, numismatics and collectors' items"
  },
  {
    "code": "47.69.30",
    "description": "Commercio al dettaglio di articoli per disegno, pittura e scultura",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.37",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of art supplies"
  },
  {
    "code": "47.69.91",
    "description": "Commercio al dettaglio di opere d'arte",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.31",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of works of art"
  },
  {
    "code": "47.69.99",
    "description": "Commercio al dettaglio di altri articoli vari culturali e ricreativi n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.99",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other various cultural and recreational goods n.e.c."
  },
  {
    "code": "47.71.10",
    "description": "Commercio al dettaglio di articoli di abbigliamento per adulti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.71.10",
      "47.71.30",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of clothing for adults"
  },
  {
    "code": "47.71.20",
    "description": "Commercio al dettaglio di articoli di abbigliamento per neonati e bambini",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.71.20",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of clothing for babies and children"
  },
  {
    "code": "47.71.30",
    "description": "Commercio al dettaglio di articoli di biancheria intima",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.71.30",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of underwear"
  },
  {
    "code": "47.71.40",
    "description": "Commercio al dettaglio di articoli di abbigliamento in pelle e pelliccia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.71.40",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of leather and fur wearing apparel"
  },
  {
    "code": "47.71.50",
    "description": "Commercio al dettaglio di accessori per l'abbigliamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.71.10",
      "47.71.50",
      "47.82.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of clothing accessories"
  },
  {
    "code": "47.72.11",
    "description": "Commercio al dettaglio di calzature e accessori per calzature per adulti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.72.10",
      "47.82.02",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of footwear and footwear accessories for adults"
  },
  {
    "code": "47.72.12",
    "description": "Commercio al dettaglio di calzature e accessori per calzature per neonati e bambini",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.72.10",
      "47.82.02",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of footwear and footwear accessories for babies and children"
  },
  {
    "code": "47.72.20",
    "description": "Commercio al dettaglio di articoli in pelle e articoli da viaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.72.20",
      "47.82.02",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of leather goods and travel accessories"
  },
  {
    "code": "47.73.10",
    "description": "Commercio al dettaglio di medicinali soggetti a prescrizione medica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.73.10",
      "47.91.10",
      "47.91.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of pharmaceutical products subject to medical prescription"
  },
  {
    "code": "47.73.20",
    "description": "Commercio al dettaglio di rimedi erboristici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.75.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of herbal remedies"
  },
  {
    "code": "47.73.90",
    "description": "Commercio al dettaglio di altri prodotti farmaceutici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.73.20",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Retail sale of other pharmaceutical products"
  },
  {
    "code": "47.74.01",
    "description": "Commercio al dettaglio di occhiali e lenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of glasses, sunglasses and lenses"
  },
  {
    "code": "47.74.09",
    "description": "Commercio al dettaglio di altri articoli medicali e ortopedici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.74.00",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other medical and orthopaedic goods"
  },
  {
    "code": "47.75.00",
    "description": "Commercio al dettaglio di cosmetici e di articoli di profumeria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.75.10",
      "47.89.03",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of cosmetic and toilet articles"
  },
  {
    "code": "47.76.10",
    "description": "Commercio al dettaglio di fiori, piante e fertilizzanti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.76.10",
      "47.89.01",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of flowers, plants and fertilisers"
  },
  {
    "code": "47.76.20",
    "description": "Commercio al dettaglio di animali da compagnia e alimenti per animali da compagnia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.52.40",
      "47.76.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of pets and pet food"
  },
  {
    "code": "47.77.00",
    "description": "Commercio al dettaglio di orologi e articoli di gioielleria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.77.00",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of watches and jewellery"
  },
  {
    "code": "47.78.10",
    "description": "Commercio al dettaglio di articoli per fotografia e ottica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.20",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of photographic and optical equipment"
  },
  {
    "code": "47.78.21",
    "description": "Commercio al dettaglio di souvenir",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.31",
      "47.78.36",
      "47.89.04",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of souvenirs"
  },
  {
    "code": "47.78.22",
    "description": "Commercio al dettaglio di articoli di artigianato",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.32",
      "47.89.04",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of craftwork"
  },
  {
    "code": "47.78.23",
    "description": "Commercio al dettaglio di articoli religiosi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.33",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of religious articles"
  },
  {
    "code": "47.78.24",
    "description": "Commercio al dettaglio di bigiotteria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.36",
      "47.89.04",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of imitation jewellery"
  },
  {
    "code": "47.78.25",
    "description": "Commercio al dettaglio di bomboniere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.34",
      "47.78.35",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of party favours"
  },
  {
    "code": "47.78.30",
    "description": "Commercio al dettaglio di combustibile per uso domestico, bombole di gas, carbone e legna da ardere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.40",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of sources for household heating"
  },
  {
    "code": "47.78.40",
    "description": "Commercio al dettaglio di prodotti per la pulizia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.60",
      "47.89.03",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of cleaning products"
  },
  {
    "code": "47.78.91",
    "description": "Commercio al dettaglio di articoli per imballaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.92",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of packaging articles"
  },
  {
    "code": "47.78.92",
    "description": "Commercio al dettaglio di articoli funerari e cimiteriali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.93",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of funeral and cemetery articles"
  },
  {
    "code": "47.78.93",
    "description": "Commercio al dettaglio di articoli per adulti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.94",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of sex articles for adults"
  },
  {
    "code": "47.78.99",
    "description": "Commercio al dettaglio di altri prodotti vari non di seconda mano n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.78.36",
      "47.78.99",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other various new goods n.e.c."
  },
  {
    "code": "47.79.10",
    "description": "Commercio al dettaglio di libri di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.10",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of second-hand books"
  },
  {
    "code": "47.79.20",
    "description": "Commercio al dettaglio di oggetti di antiquariato e mobili di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.20",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of antiques and second-hand furniture"
  },
  {
    "code": "47.79.31",
    "description": "Commercio al dettaglio di articoli di abbigliamento di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.30",
      "47.82.01",
      "47.82.02",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of second-hand clothes"
  },
  {
    "code": "47.79.32",
    "description": "Commercio al dettaglio di orologi e articoli di gioielleria di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.30",
      "47.89.04",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of second-hand watches and jewellery"
  },
  {
    "code": "47.79.39",
    "description": "Commercio al dettaglio di altri articoli di seconda mano n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.30",
      "47.82.01",
      "47.82.02",
      "47.89.02",
      "47.89.04",
      "47.89.05",
      "47.89.09",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10"
    ],
    "candidatePercentages": [
      40,
      54
    ],
    "descriptionEn": "Retail sale of other second-hand goods n.e.c."
  },
  {
    "code": "47.81.10",
    "description": "Commercio al dettaglio di automobili e autoveicoli leggeri",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.11.01"
    ],
    "descriptionEn": "Retail sale of cars and light motor vehicles"
  },
  {
    "code": "47.81.20",
    "description": "Commercio al dettaglio di altri autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.19.01"
    ],
    "descriptionEn": "Retail sale of other motor vehicles"
  },
  {
    "code": "47.82.00",
    "description": "Commercio al dettaglio di parti e accessori di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.32.00"
    ],
    "descriptionEn": "Retail sale of motor vehicle parts and accessories"
  },
  {
    "code": "47.83.10",
    "description": "Commercio al dettaglio di motocicli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.40.11"
    ],
    "descriptionEn": "Retail sale of motorcycles"
  },
  {
    "code": "47.83.20",
    "description": "Commercio al dettaglio di parti e accessori di motocicli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.40.21"
    ],
    "descriptionEn": "Retail sale of motorcycle parts and accessories"
  },
  {
    "code": "47.91.10",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio non specializzato di articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.19.90",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for non-specialised retail sale of second-hand goods"
  },
  {
    "code": "47.91.20",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio non specializzato di prodotti nuovi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.11.10",
      "47.11.20",
      "47.11.30",
      "47.11.40",
      "47.11.50",
      "47.19.10",
      "47.19.20",
      "47.19.90",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for non-specialised retail sale of new goods"
  },
  {
    "code": "47.92.10",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di prodotti alimentari e bevande",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.21.01",
      "47.21.02",
      "47.22.00",
      "47.23.00",
      "47.24.10",
      "47.24.20",
      "47.25.00",
      "47.26.00",
      "47.29.10",
      "47.29.20",
      "47.29.30",
      "47.29.90",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "47.99.20",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of food and beverages"
  },
  {
    "code": "47.92.21",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di autoveicoli e motocicli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.11.01",
      "45.11.02",
      "45.19.02",
      "45.40.12",
      "47.79.40",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of second-hand motor vehicles and motorcycles"
  },
  {
    "code": "47.92.22",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di parti e accessori di autoveicoli e motocicli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.31.02",
      "45.32.00",
      "45.40.22",
      "47.79.40",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of motor vehicle and motorcycle second-hand parts and accessories"
  },
  {
    "code": "47.92.29",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di altri articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of other second-hand goods"
  },
  {
    "code": "47.92.31",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di autoveicoli, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.11.01",
      "45.11.02",
      "45.19.02",
      "47.79.40",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new motor vehicles"
  },
  {
    "code": "47.92.32",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di parti e accessori di autoveicoli, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.31.02",
      "45.32.00",
      "47.79.40",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new motor vehicle parts and accessories"
  },
  {
    "code": "47.92.33",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di motocicli, parti e accessori di motocicli, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.40.12",
      "45.40.22",
      "47.79.40",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new motorcycles, motorcycle parts and accessories"
  },
  {
    "code": "47.92.34",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di elettrodomestici e altri articoli per la casa, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.54.00",
      "47.59.20",
      "47.59.40",
      "47.59.91",
      "47.59.99",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new electrical household appliances and other household goods"
  },
  {
    "code": "47.92.35",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di prodotti tessili, articoli di abbigliamento e calzature, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.51.10",
      "47.51.20",
      "47.53.11",
      "47.71.10",
      "47.71.20",
      "47.71.30",
      "47.71.40",
      "47.71.50",
      "47.72.10",
      "47.72.20",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new textiles, clothing and footwear"
  },
  {
    "code": "47.92.36",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di cosmetici e di articoli di profumeria, esclusi articoli di seconda mano",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.75.10",
      "47.75.20",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new cosmetic and toilet articles"
  },
  {
    "code": "47.92.39",
    "description": "Attività di servizi di intermediazione per il commercio al dettaglio specializzato di prodotti nuovi n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.30.00",
      "47.41.00",
      "47.42.00",
      "47.43.00",
      "47.52.10",
      "47.52.20",
      "47.52.30",
      "47.52.40",
      "47.53.12",
      "47.53.20",
      "47.59.10",
      "47.59.30",
      "47.59.50",
      "47.59.60",
      "47.59.99",
      "47.61.00",
      "47.62.10",
      "47.62.20",
      "47.63.00",
      "47.64.10",
      "47.64.20",
      "47.65.00",
      "47.73.10",
      "47.73.20",
      "47.74.00",
      "47.76.10",
      "47.76.20",
      "47.77.00",
      "47.78.10",
      "47.78.20",
      "47.78.31",
      "47.78.32",
      "47.78.33",
      "47.78.34",
      "47.78.35",
      "47.78.36",
      "47.78.37",
      "47.78.40",
      "47.78.50",
      "47.78.60",
      "47.78.91",
      "47.78.92",
      "47.78.93",
      "47.78.94",
      "47.78.99",
      "47.79.40",
      "47.91.10",
      "47.91.20",
      "47.91.30",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for specialised retail sale of new goods n.e.c."
  },
  {
    "code": "49.11.00",
    "description": "Trasporto di passeggeri su ferrovia pesante",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.10.00"
    ],
    "descriptionEn": "Passenger heavy rail transport"
  },
  {
    "code": "49.12.00",
    "description": "Altri trasporti ferroviari di passeggeri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "49.10.00",
      "49.31.00",
      "49.39.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other passenger rail transport"
  },
  {
    "code": "49.20.00",
    "description": "Trasporto ferroviario di merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.20.00"
    ],
    "descriptionEn": "Freight rail transport"
  },
  {
    "code": "49.31.01",
    "description": "Trasporto di linea di passeggeri su strada specializzato per visite turistiche",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "49.31.00",
      "49.39.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Scheduled passenger transport by road for sightseeing"
  },
  {
    "code": "49.31.02",
    "description": "Altri trasporti di linea di passeggeri su strada",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "49.31.00",
      "49.39.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other scheduled passenger transport by road"
  },
  {
    "code": "49.32.01",
    "description": "Trasporto non di linea di passeggeri su strada specializzato per visite turistiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.39.09"
    ],
    "descriptionEn": "Non-scheduled passenger transport by road for sightseeing"
  },
  {
    "code": "49.32.02",
    "description": "Altri trasporti non di linea di passeggeri su strada",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.39.09"
    ],
    "descriptionEn": "Other non-scheduled passenger transport by road"
  },
  {
    "code": "49.33.10",
    "description": "Trasporto su taxi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.32.10"
    ],
    "descriptionEn": "Taxi services"
  },
  {
    "code": "49.33.20",
    "description": "Trasporto su veicoli a noleggio con conducente",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.32.20"
    ],
    "descriptionEn": "Private hire vehicles with driver"
  },
  {
    "code": "49.34.00",
    "description": "Trasporto di passeggeri mediante funivie e sciovie",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.12.00",
      "49.31.00",
      "49.39.01",
      "49.41.00"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Passenger transport by cableways and ski lifts"
  },
  {
    "code": "49.39.00",
    "description": "Altri trasporti terrestri di passeggeri n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.39.09"
    ],
    "descriptionEn": "Other passenger land transport n.e.c."
  },
  {
    "code": "49.41.00",
    "description": "Trasporto di merci su strada",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.41.00"
    ],
    "descriptionEn": "Freight transport by road"
  },
  {
    "code": "49.42.00",
    "description": "Servizi di trasloco",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.42.00"
    ],
    "descriptionEn": "Removal services"
  },
  {
    "code": "49.50.10",
    "description": "Trasporto mediante condotte di gas",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.50.10"
    ],
    "descriptionEn": "Transport of gases via pipeline"
  },
  {
    "code": "49.50.20",
    "description": "Trasporto mediante condotte di liquidi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "49.50.20"
    ],
    "descriptionEn": "Transport of liquids via pipeline"
  },
  {
    "code": "50.10.00",
    "description": "Trasporto marittimo e costiero di passeggeri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "50.10.00"
    ],
    "descriptionEn": "Sea and coastal passenger water transport"
  },
  {
    "code": "50.20.00",
    "description": "Trasporto marittimo e costiero di merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "50.20.00"
    ],
    "descriptionEn": "Sea and coastal freight water transport"
  },
  {
    "code": "50.30.00",
    "description": "Trasporto per vie d'acqua interne di passeggeri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "50.30.00"
    ],
    "descriptionEn": "Inland passenger water transport"
  },
  {
    "code": "50.40.00",
    "description": "Trasporto per vie d'acqua interne di merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "50.40.00"
    ],
    "descriptionEn": "Inland freight water transport"
  },
  {
    "code": "51.10.10",
    "description": "Trasporto aereo di linea di passeggeri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "51.10.10"
    ],
    "descriptionEn": "Scheduled air transport of passengers"
  },
  {
    "code": "51.10.20",
    "description": "Trasporto aereo non di linea di passeggeri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "51.10.20"
    ],
    "descriptionEn": "Non-scheduled air transport of passengers"
  },
  {
    "code": "51.21.00",
    "description": "Trasporto aereo di merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "51.21.00"
    ],
    "descriptionEn": "Freight air transport"
  },
  {
    "code": "51.22.00",
    "description": "Trasporto spaziale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "51.22.00"
    ],
    "descriptionEn": "Space transport"
  },
  {
    "code": "52.10.10",
    "description": "Magazzinaggio e deposito non refrigerato",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.10.10"
    ],
    "descriptionEn": "Operation of non-refrigerated storage and warehouse facilities"
  },
  {
    "code": "52.10.20",
    "description": "Magazzinaggio e deposito refrigerato",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.10.20"
    ],
    "descriptionEn": "Operation of refrigerated warehouses and cool stores"
  },
  {
    "code": "52.21.10",
    "description": "Gestione di infrastrutture ferroviarie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.10"
    ],
    "descriptionEn": "Operation of railroad infrastructure and rail related facilities"
  },
  {
    "code": "52.21.20",
    "description": "Gestione e manutenzione di strade",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.20"
    ],
    "descriptionEn": "Operation and maintenance of roads"
  },
  {
    "code": "52.21.30",
    "description": "Gestione di stazioni per autobus",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.30"
    ],
    "descriptionEn": "Operation of bus stations"
  },
  {
    "code": "52.21.40",
    "description": "Gestione di centri di movimentazione merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.40"
    ],
    "descriptionEn": "Operation of stations for the handling of goods"
  },
  {
    "code": "52.21.50",
    "description": "Gestione di parcheggi e autorimesse",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.50"
    ],
    "descriptionEn": "Operation of parking lots and garages"
  },
  {
    "code": "52.21.60",
    "description": "Attività di traino e soccorso stradale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.60"
    ],
    "descriptionEn": "Towing and roadside assistance"
  },
  {
    "code": "52.21.90",
    "description": "Altri servizi di supporto al trasporto terrestre",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.21.90"
    ],
    "descriptionEn": "Other service activities incidental to land transportation"
  },
  {
    "code": "52.22.01",
    "description": "Liquefazione e rigassificazione di gas a scopo di trasporto marittimo e per vie d'acqua interne",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.22.01"
    ],
    "descriptionEn": "Liquefaction and regasification of natural gas for the purpose of water transportation"
  },
  {
    "code": "52.22.09",
    "description": "Altri servizi di supporto al trasporto marittimo e per vie d'acqua interne",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.22.09",
      "52.29.21"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other service activities incidental to water transportation"
  },
  {
    "code": "52.23.00",
    "description": "Servizi di supporto al trasporto aereo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.23.00"
    ],
    "descriptionEn": "Service activities incidental to air transportation"
  },
  {
    "code": "52.24.10",
    "description": "Movimentazione merci relativa a trasporti aerei",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.24.10"
    ],
    "descriptionEn": "Cargo handling incidental to air transportation"
  },
  {
    "code": "52.24.20",
    "description": "Movimentazione merci relativa a trasporti marittimi e per vie d'acqua interne",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.24.20"
    ],
    "descriptionEn": "Cargo handling incidental to water transportation"
  },
  {
    "code": "52.24.30",
    "description": "Movimentazione merci relativa a trasporti ferroviari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.24.30"
    ],
    "descriptionEn": "Cargo handling incidental to rail transportation"
  },
  {
    "code": "52.24.40",
    "description": "Movimentazione merci relativa ad altri trasporti terrestri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "49.41.00",
      "52.24.40"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Cargo handling incidental to other land transportation"
  },
  {
    "code": "52.25.01",
    "description": "Servizi di logistica per opere d'arte",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "52.29.22"
    ],
    "descriptionEn": "Logistics service activities for works of art"
  },
  {
    "code": "52.25.09",
    "description": "Altri servizi di logistica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.29.21",
      "52.29.22"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other logistics service activities"
  },
  {
    "code": "52.26.01",
    "description": "Attività di agenti e agenzie di dogana",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.29.10",
      "52.29.21"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of customs agents"
  },
  {
    "code": "52.26.02",
    "description": "Attività di spedizione merci",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.29.10",
      "52.29.21"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Freight forwarding services"
  },
  {
    "code": "52.31.00",
    "description": "Attività di servizi di intermediazione per il trasporto di merci",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "52.29.21",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for freight transportation"
  },
  {
    "code": "52.32.00",
    "description": "Attività di servizi di intermediazione per il trasporto di passeggeri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "49.32.10",
      "49.32.20",
      "52.21.90",
      "52.29.21",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "79.11.00",
      "79.90.19"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for passenger transportation"
  },
  {
    "code": "53.10.00",
    "description": "Attività postali con obbligo di servizio universale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "53.10.00"
    ],
    "descriptionEn": "Postal activities under universal service obligation"
  },
  {
    "code": "53.20.00",
    "description": "Altre attività postali e di corriere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "53.20.00",
      "96.01.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other postal and courier activities"
  },
  {
    "code": "53.30.00",
    "description": "Attività di servizi di intermediazione per attività postali e di corriere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for postal and courier activities"
  },
  {
    "code": "55.10.00",
    "description": "Servizi di alloggio di alberghi e simili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "55.10.00",
      "55.20.10"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Hotels and similar accommodation"
  },
  {
    "code": "55.20.10",
    "description": "Ostelli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.20.20"
    ],
    "descriptionEn": "Accommodation in hostels"
  },
  {
    "code": "55.20.20",
    "description": "Rifugi e baite di montagna",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.20.30"
    ],
    "descriptionEn": "Accommodation in mountain huts and lodges"
  },
  {
    "code": "55.20.31",
    "description": "Case religiose di ospitalità",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "55.20.40",
      "55.20.51 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Religious accommodation"
  },
  {
    "code": "55.20.32",
    "description": "Altre case sociali di ospitalità",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "55.20.40",
      "55.20.51 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Other social accommodation"
  },
  {
    "code": "55.20.41",
    "description": "Bed and breakfast",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "55.20.51 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Bed and breakfast units"
  },
  {
    "code": "55.20.42",
    "description": "Servizi di alloggio in camere, case e appartamenti per vacanze",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "55.20.51 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Accommodation by private households"
  },
  {
    "code": "55.20.51",
    "description": "Servizi di alloggio in aziende agricole",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.20.52"
    ],
    "descriptionEn": "Accommodation on farms"
  },
  {
    "code": "55.20.52",
    "description": "Servizi di alloggio in aziende ittiche",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "55.20.51 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Accommodation on fish farms"
  },
  {
    "code": "55.30.01",
    "description": "Campeggi",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.30.00"
    ],
    "descriptionEn": "Camping grounds"
  },
  {
    "code": "55.30.02",
    "description": "Villaggi turistici e alloggi glamping",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "55.20.10",
      "55.30.00"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Camping villages, including glamping"
  },
  {
    "code": "55.30.03",
    "description": "Aree attrezzate per veicoli ricreazionali",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.30.00"
    ],
    "descriptionEn": "Recreational vehicle parks"
  },
  {
    "code": "55.30.04",
    "description": "Marina resort",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "55.30.00"
    ],
    "descriptionEn": "Marina resorts"
  },
  {
    "code": "55.40.00",
    "description": "Attività di servizi di intermediazione per servizi di alloggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "79.11.00",
      "79.90.19"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for accommodation"
  },
  {
    "code": "55.90.00",
    "description": "Altri servizi di alloggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "55.90.10",
      "55.90.20",
      "68.20.01"
    ],
    "candidatePercentages": [
      40,
      86
    ],
    "descriptionEn": "Other accommodation"
  },
  {
    "code": "56.11.11",
    "description": "Attività di ristoranti con servizio al tavolo, escluse gelaterie e pasticcerie",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "56.10.11 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Table-service restaurants, other than ice cream parlours and pastry shops"
  },
  {
    "code": "56.11.12",
    "description": "Attività di ristoranti senza servizio al tavolo o da asporto, escluse gelaterie e pasticcerie",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "56.10.20",
      "96.09.09"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Self-service or takeaway restaurants, other than ice cream parlours and pastry shops"
  },
  {
    "code": "56.11.21",
    "description": "Attività di gelaterie con servizio al tavolo",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.30"
    ],
    "descriptionEn": "Table-service ice cream parlours"
  },
  {
    "code": "56.11.22",
    "description": "Attività di gelaterie senza servizio al tavolo o da asporto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.30"
    ],
    "descriptionEn": "Self-service or take-away ice cream parlours"
  },
  {
    "code": "56.11.23",
    "description": "Attività di pasticcerie con servizio al tavolo",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.30"
    ],
    "descriptionEn": "Table-service pastry shops"
  },
  {
    "code": "56.11.24",
    "description": "Attività di pasticcerie senza servizio al tavolo o da asporto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.30"
    ],
    "descriptionEn": "Self-service or takeaway pastry shops"
  },
  {
    "code": "56.11.91",
    "description": "Attività di ristoranti connesse alle aziende agricole",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.12"
    ],
    "descriptionEn": "Restaurant activities on the premises on farms"
  },
  {
    "code": "56.11.92",
    "description": "Attività di ristoranti connesse alle aziende ittiche",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "56.10.11 P"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Restaurant activities on the premises on fish farms"
  },
  {
    "code": "56.11.93",
    "description": "Attività di ristoranti a bordo di mezzi di trasporto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.50"
    ],
    "descriptionEn": "Restaurant activities on transport equipment"
  },
  {
    "code": "56.12.01",
    "description": "Attività di servizi di ristorazione mobile di ristoranti e altri esercizi di ristorazione simili",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.42"
    ],
    "descriptionEn": "Mobile food service activities by restaurants and other similar food operators"
  },
  {
    "code": "56.12.02",
    "description": "Attività di servizi di ristorazione mobile di gelaterie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.41"
    ],
    "descriptionEn": "Mobile food service activities by ice cream vendors"
  },
  {
    "code": "56.12.03",
    "description": "Attività di servizi di ristorazione mobile di pasticcerie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.10.41"
    ],
    "descriptionEn": "Mobile food service activities by pastry vendors"
  },
  {
    "code": "56.21.01",
    "description": "Attività di catering per eventi presso location dei clienti",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.21.00"
    ],
    "descriptionEn": "Event catering activities on the premises of the client organisation"
  },
  {
    "code": "56.21.02",
    "description": "Attività di catering per eventi presso sale per banchetti",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.21.00"
    ],
    "descriptionEn": "Event catering activities on the premises of catering halls"
  },
  {
    "code": "56.22.01",
    "description": "Attività di servizi di catering su base contrattuale",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.29.20"
    ],
    "descriptionEn": "Contract catering service activities"
  },
  {
    "code": "56.22.02",
    "description": "Altri servizi di ristorazione",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.29.10"
    ],
    "descriptionEn": "Other food service activities"
  },
  {
    "code": "56.30.01",
    "description": "Attività di somministrazione di bevande in bar e caffetterie",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.30.00"
    ],
    "descriptionEn": "Beverage serving activities in bars and coffee houses"
  },
  {
    "code": "56.30.02",
    "description": "Attività di somministrazione di bevande in lounge cocktail bar",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.30.00"
    ],
    "descriptionEn": "Beverage serving activities in cocktail lounges"
  },
  {
    "code": "56.30.03",
    "description": "Attività di somministrazione mobile di bevande",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.30.00"
    ],
    "descriptionEn": "Mobile beverage serving activities"
  },
  {
    "code": "56.30.04",
    "description": "Attività di somministrazione di bevande a bordo di mezzi di trasporto",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "56.30.00"
    ],
    "descriptionEn": "Bar activities on transport equipment"
  },
  {
    "code": "56.40.00",
    "description": "Attività di servizi di intermediazione per servizi di ristorazione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "79.90.19"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for food and beverage services activities"
  },
  {
    "code": "58.11.00",
    "description": "Edizione di libri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "58.11.00"
    ],
    "descriptionEn": "Publishing of books"
  },
  {
    "code": "58.12.00",
    "description": "Edizione di quotidiani",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "58.13.00"
    ],
    "descriptionEn": "Publishing of newspapers"
  },
  {
    "code": "58.13.00",
    "description": "Edizione di riviste e periodici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "58.14.00"
    ],
    "descriptionEn": "Publishing of journals and periodicals"
  },
  {
    "code": "58.19.00",
    "description": "Altre attività editoriali, esclusa l'edizione di software",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "58.12.01",
      "58.12.02",
      "58.19.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other publishing activities, except software publishing"
  },
  {
    "code": "58.21.00",
    "description": "Edizione di videogiochi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "58.21.00",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Publishing of video games"
  },
  {
    "code": "58.29.00",
    "description": "Edizione di altri software",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "58.29.00",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Other software publishing"
  },
  {
    "code": "59.11.00",
    "description": "Attività di produzione cinematografica, di video e programmi televisivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "59.11.00"
    ],
    "descriptionEn": "Motion picture, video and television programme production activities"
  },
  {
    "code": "59.12.00",
    "description": "Attività di post-produzione cinematografica, di video e programmi televisivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "59.12.00"
    ],
    "descriptionEn": "Motion picture, video and television programme post-production activities"
  },
  {
    "code": "59.13.00",
    "description": "Attività di distribuzione cinematografica, di video e programmi televisivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "59.13.00"
    ],
    "descriptionEn": "Motion picture and video distribution activities"
  },
  {
    "code": "59.14.00",
    "description": "Attività di proiezione cinematografica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "59.14.00"
    ],
    "descriptionEn": "Motion picture projection activities"
  },
  {
    "code": "59.20.10",
    "description": "Attività di registrazione sonora",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "59.20.30"
    ],
    "descriptionEn": "Sound recording activities"
  },
  {
    "code": "59.20.20",
    "description": "Editoria musicale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "59.20.10",
      "59.20.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Music publishing activities"
  },
  {
    "code": "60.10.00",
    "description": "Attività di trasmissione radiofonica e distribuzione di audio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "60.10.00"
    ],
    "descriptionEn": "Radio broadcasting and audio distribution activities"
  },
  {
    "code": "60.20.00",
    "description": "Attività di programmazione e trasmissione televisive e di distribuzione di video",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "59.13.00",
      "60.20.00",
      "63.11.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Television programming, broadcasting and video distribution activities"
  },
  {
    "code": "60.31.00",
    "description": "Attività delle agenzie di stampa",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "63.91.00"
    ],
    "descriptionEn": "News agency activities"
  },
  {
    "code": "60.39.00",
    "description": "Altre attività di distribuzione di contenuti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.91.10",
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.11.30",
      "63.12.00",
      "63.99.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Other content distribution activities"
  },
  {
    "code": "61.10.01",
    "description": "Attività di telecomunicazioni fisse",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "61.10.00"
    ],
    "descriptionEn": "Wired telecommunication activities"
  },
  {
    "code": "61.10.02",
    "description": "Attività di telecomunicazioni mobili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "61.20.00"
    ],
    "descriptionEn": "Wireless telecommunication activities"
  },
  {
    "code": "61.10.03",
    "description": "Attività di telecomunicazioni satellitari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "61.30.00"
    ],
    "descriptionEn": "Satellite telecommunication activities"
  },
  {
    "code": "61.20.00",
    "description": "Attività di rivendita di telecomunicazioni e attività di servizi di intermediazione per telecomunicazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.20",
      "61.90.91",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Telecommunication reselling activities and intermediation service activities for telecommunication"
  },
  {
    "code": "61.90.10",
    "description": "Erogazione di servizi di accesso a Internet",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "61.90.10"
    ],
    "descriptionEn": "Provision of internet access"
  },
  {
    "code": "61.90.20",
    "description": "Erogazione di servizi di messaggistica e di notifica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "61.20.00",
      "61.90.99"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Provision of text messaging and notification services"
  },
  {
    "code": "61.90.90",
    "description": "Altre attività di telecomunicazioni n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "61.90.99"
    ],
    "descriptionEn": "Other telecommunication activities n.e.c."
  },
  {
    "code": "62.10.00",
    "description": "Attività di programmazione informatica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "62.01.00"
    ],
    "descriptionEn": "Computer programming activities"
  },
  {
    "code": "62.20.10",
    "description": "Attività di consulenza informatica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "62.02.00"
    ],
    "descriptionEn": "Computer consultancy"
  },
  {
    "code": "62.20.20",
    "description": "Attività di gestione di strutture informatiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "62.03.00"
    ],
    "descriptionEn": "Computer facilities management activities"
  },
  {
    "code": "62.90.01",
    "description": "Configurazione di personal computer",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "62.09.01"
    ],
    "descriptionEn": "Installation (setting-up) of personal computers"
  },
  {
    "code": "62.90.09",
    "description": "Altre attività dei servizi connessi alle tecnologie dell'informazione e dell'informatica n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "62.09.09"
    ],
    "descriptionEn": "Other information technology and computer service activities n.e.c."
  },
  {
    "code": "63.10.10",
    "description": "Fornitura di infrastrutture informatiche, hosting e attività connesse",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.10.10",
      "63.11.20",
      "63.11.30"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Computing infrastructure, hosting and related activities"
  },
  {
    "code": "63.10.21",
    "description": "Elaborazione dati contabili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.10.10",
      "63.11.11",
      "63.11.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Accounting data processing"
  },
  {
    "code": "63.10.29",
    "description": "Elaborazione altri dati",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.10.10",
      "63.11.19",
      "63.11.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other data processing"
  },
  {
    "code": "63.91.00",
    "description": "Attività dei portali di ricerca sul web",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "63.12.00"
    ],
    "descriptionEn": "Web search portal activities"
  },
  {
    "code": "63.92.00",
    "description": "Altre attività dei servizi di informazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "63.99.00"
    ],
    "descriptionEn": "Other information service activities"
  },
  {
    "code": "64.11.00",
    "description": "Attività delle banche centrali",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.11.00"
    ],
    "descriptionEn": "Central banking"
  },
  {
    "code": "64.19.10",
    "description": "Altre intermediazioni monetarie fornite da istituti monetari diversi dalla banca centrale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.19.10",
      "66.19.40"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other monetary intermediation provided by monetary institutions other than central banks"
  },
  {
    "code": "64.19.20",
    "description": "Altre intermediazioni monetarie fornite da istituti di moneta elettronica",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.19.30"
    ],
    "descriptionEn": "Other monetary intermediation provided by electronic money issuers"
  },
  {
    "code": "64.19.30",
    "description": "Altre intermediazioni monetarie fornite da Cassa Depositi e Prestiti (CDP)",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.19.40"
    ],
    "descriptionEn": "Other monetary intermediation provided by Cassa Depositi e Prestiti (CDP)"
  },
  {
    "code": "64.21.00",
    "description": "Attività delle società di partecipazione (holding)",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.20.00"
    ],
    "descriptionEn": "Activities of holding companies"
  },
  {
    "code": "64.22.00",
    "description": "Attività dei conduit di finanziamento",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.20.00",
      "64.99.60"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities of financing conduits"
  },
  {
    "code": "64.31.00",
    "description": "Attività dei fondi di investimento del mercato monetario e del mercato non monetario",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.19.20",
      "64.30.10",
      "64.30.20"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities of money market and non-money market investments funds"
  },
  {
    "code": "64.32.00",
    "description": "Attività di conti fiduciari, per la gestione dell'eredità e di agenzia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.20.00",
      "64.30.10",
      "64.30.20",
      "64.99.60"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities of trust, estate and agency accounts"
  },
  {
    "code": "64.91.00",
    "description": "Leasing finanziario",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.91.00"
    ],
    "descriptionEn": "Financial leasing"
  },
  {
    "code": "64.92.10",
    "description": "Attività di factoring",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.99.20"
    ],
    "descriptionEn": "Factoring activities"
  },
  {
    "code": "64.92.91",
    "description": "Altre attività di concessione del credito fornite dai consorzi di garanzia collettiva fidi",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "64.92.01"
    ],
    "descriptionEn": "Other credit granting provided by loan guarantee consortia"
  },
  {
    "code": "64.92.99",
    "description": "Altre attività varie di concessione del credito n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.92.09",
      "64.99.40"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other various credit granting n.e.c."
  },
  {
    "code": "64.99.00",
    "description": "Altre attività di servizi finanziari, ad esclusione di assicurazioni e fondi pensione n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.99.30",
      "64.99.40",
      "64.99.50",
      "64.99.60"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other financial service activities, except insurance and pension funding n.e.c."
  },
  {
    "code": "65.11.00",
    "description": "Assicurazioni sulla vita",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "65.11.00"
    ],
    "descriptionEn": "Life insurance"
  },
  {
    "code": "65.12.00",
    "description": "Assicurazioni diverse da quelle sulla vita",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "65.12.00"
    ],
    "descriptionEn": "Non-life insurance"
  },
  {
    "code": "65.20.00",
    "description": "Riassicurazioni",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "65.20.00"
    ],
    "descriptionEn": "Reinsurance"
  },
  {
    "code": "65.30.00",
    "description": "Fondi pensione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "65.30.10",
      "65.30.20",
      "65.30.30"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Pension funding"
  },
  {
    "code": "66.11.00",
    "description": "Amministrazione di mercati finanziari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.99.10",
      "66.11.00"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Administration of financial markets"
  },
  {
    "code": "66.12.00",
    "description": "Attività di negoziazione di contratti relativi a titoli e merci",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.99.10",
      "66.12.00"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Security and commodity contracts brokerage"
  },
  {
    "code": "66.19.10",
    "description": "Attività di elaborazione e liquidazione delle transazioni finanziarie tramite carta di credito",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.19.10"
    ],
    "descriptionEn": "Financial transaction processing and settlement activities"
  },
  {
    "code": "66.19.21",
    "description": "Attività di consulenza finanziaria fornite da consulenti finanziari abilitati all'offerta fuori sede",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.19.21"
    ],
    "descriptionEn": "Financial advisory activities provided by financial advisors authorised for off-branch offerings"
  },
  {
    "code": "66.19.22",
    "description": "Altre attività di consulenza finanziaria",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.99.10",
      "66.19.22"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other financial advisory activities"
  },
  {
    "code": "66.19.90",
    "description": "Altre attività ausiliarie dei servizi finanziari n.c.a., escluse assicurazioni e fondi pensione",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.19.50"
    ],
    "descriptionEn": "Other activities auxiliary to financial services n.e.c., except insurance and pension funding"
  },
  {
    "code": "66.21.00",
    "description": "Valutazione dei rischi e dei danni",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.21.00"
    ],
    "descriptionEn": "Risk and damage evaluation"
  },
  {
    "code": "66.22.00",
    "description": "Attività di agenti e intermediari delle assicurazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "66.22.01",
      "66.22.02",
      "66.22.03",
      "66.22.04"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities of insurance agents and brokers"
  },
  {
    "code": "66.29.01",
    "description": "Attività di vigilanza su assicurazioni e fondi pensione",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.29.01"
    ],
    "descriptionEn": "Financial supervisory activities for insurance and pension funding"
  },
  {
    "code": "66.29.09",
    "description": "Altre attività ausiliarie delle assicurazioni e dei fondi pensione n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.29.09"
    ],
    "descriptionEn": "Other activities auxiliary to insurance and pension funding n.e.c."
  },
  {
    "code": "66.30.01",
    "description": "Gestione di organismi di investimento collettivo del risparmio, fondi pensione e portafogli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.30.20",
      "64.99.10",
      "66.30.00"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Management of collective investment undertakings, pension funds and portfolio"
  },
  {
    "code": "66.30.02",
    "description": "Servizi di gestione di trust",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "66.30.00"
    ],
    "descriptionEn": "Trustee services"
  },
  {
    "code": "66.30.03",
    "description": "Servizi fiduciari e di custodia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "64.99.10",
      "66.19.30",
      "66.30.00"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Fiduciary and custody services"
  },
  {
    "code": "68.11.00",
    "description": "Compravendita di beni immobili effettuata su beni propri",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "68.10.00"
    ],
    "descriptionEn": "Buying and selling of own real estate"
  },
  {
    "code": "68.12.00",
    "description": "Sviluppo di progetti immobiliari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "41.10.00",
      "42.99.01"
    ],
    "candidatePercentages": [
      86
    ],
    "descriptionEn": "Development of building projects"
  },
  {
    "code": "68.20.01",
    "description": "Affitto e gestione di terreni per telecomunicazioni propri o in locazione",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "68.20.01"
    ],
    "descriptionEn": "Rental and operating of own or leased non-residential land for telecommunication activities"
  },
  {
    "code": "68.20.02",
    "description": "Affitto e gestione di altri terreni ed edifici non residenziali, impianti e fabbriche propri o in locazione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "68.20.01",
      "68.20.02",
      "82.11.02",
      "82.99.30"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Rental and operating of own or leased non-residential land and buildings, plants and factories"
  },
  {
    "code": "68.20.09",
    "description": "Affitto e gestione di beni immobili propri o in locazione n.c.a.",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "68.20.01"
    ],
    "descriptionEn": "Rental and operating of own or leased real estate n.e.c."
  },
  {
    "code": "68.31.00",
    "description": "Attività di servizi di intermediazione per attività immobiliari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "68.31.00"
    ],
    "candidatePercentages": [
      40,
      67,
      86
    ],
    "descriptionEn": "Intermediation service activities for real estate activities"
  },
  {
    "code": "68.32.01",
    "description": "Gestione di beni immobili per conto terzi",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "68.32.00"
    ],
    "descriptionEn": "Management of real estate on a fee or contract basis"
  },
  {
    "code": "68.32.09",
    "description": "Altre attività immobiliari per conto terzi n.c.a.",
    "status": "mapped",
    "coefficientPercent": 86,
    "category": "Construction and real estate activities",
    "legacyCodes": [
      "68.31.00"
    ],
    "descriptionEn": "Other real estate activities on a fee or contract basis n.e.c."
  },
  {
    "code": "69.10.10",
    "description": "Attività legali e giuridiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.10.10"
    ],
    "descriptionEn": "Legal advice and representation activities"
  },
  {
    "code": "69.10.20",
    "description": "Attività notarili",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.10.20"
    ],
    "descriptionEn": "Notarial activities"
  },
  {
    "code": "69.10.30",
    "description": "Attività di supporto alle attività legali, giuridiche e notarili",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "69.10.10",
      "69.10.20"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Support activities for legal activities"
  },
  {
    "code": "69.20.01",
    "description": "Attività di commercialisti",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "69.20.11 P",
      "69.20.12 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities provided by accountants"
  },
  {
    "code": "69.20.02",
    "description": "Attività di revisori legali in ambito contabile",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "69.20.13",
      "69.20.20"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities provided by accounting auditors"
  },
  {
    "code": "69.20.03",
    "description": "Attività di esperti contabili",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "69.20.11 P",
      "69.20.12 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities provided by accounting experts"
  },
  {
    "code": "69.20.04",
    "description": "Attività di consulenti del lavoro",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.20.30"
    ],
    "descriptionEn": "Activities provided by labour consultants"
  },
  {
    "code": "69.20.05",
    "description": "Attività di altri soggetti simili in materia di contabilità delle retribuzioni e buste paga",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.20.15"
    ],
    "descriptionEn": "Activities provided by other similar consultants in the field of payroll accounting"
  },
  {
    "code": "69.20.06",
    "description": "Attività di altri consulenti, periti e altri soggetti simili in ambito tributario e contabile",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.20.13"
    ],
    "descriptionEn": "Activities provided by accounting consultants and other similar consultants"
  },
  {
    "code": "69.20.07",
    "description": "Attività di centri di assistenza fiscale",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "69.20.14"
    ],
    "descriptionEn": "Activities provided by tax assistance centres"
  },
  {
    "code": "70.10.00",
    "description": "Attività di sedi centrali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "70.10.00",
      "70.22.09"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities of head offices"
  },
  {
    "code": "70.20.01",
    "description": "Attività di consulenza in materia di logistica",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "70.22.01"
    ],
    "descriptionEn": "Logistics management consulting activities"
  },
  {
    "code": "70.20.02",
    "description": "Attività di certificazione di processi",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "71.20.21 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Certification of processes"
  },
  {
    "code": "70.20.09",
    "description": "Consulenza imprenditoriale e altre attività di consulenza gestionale n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "70.22.09"
    ],
    "descriptionEn": "Business and other management consultancy activities n.e.c."
  },
  {
    "code": "71.11.01",
    "description": "Progettazione, pianificazione e supervisione di scavi archeologici",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.11.00"
    ],
    "descriptionEn": "Design, planning and overseeing of archaeological excavations"
  },
  {
    "code": "71.11.09",
    "description": "Attività di architettura n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.11.00"
    ],
    "descriptionEn": "Architectural activities n.e.c."
  },
  {
    "code": "71.12.10",
    "description": "Attività di ingegneria",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.12.10"
    ],
    "descriptionEn": "Engineering activities"
  },
  {
    "code": "71.12.20",
    "description": "Gestione di progetti relativi a opere di ingegneria integrata",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.12.20"
    ],
    "descriptionEn": "Project management activities related to integrated engineering"
  },
  {
    "code": "71.12.30",
    "description": "Elaborazione e supervisione di progetti da parte di geometri",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.12.30"
    ],
    "descriptionEn": "Technical consulting provided by surveyors"
  },
  {
    "code": "71.12.40",
    "description": "Attività di cartografia e aerofotogrammetria",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.12.40"
    ],
    "descriptionEn": "Cartographic and aerophotogrammetric activities"
  },
  {
    "code": "71.12.50",
    "description": "Attività di geologia, di prospezione geognostica e mineraria",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.12.50"
    ],
    "descriptionEn": "Geophysical and geodetic surveying activities"
  },
  {
    "code": "71.20.11",
    "description": "Collaudi e analisi tecniche per indagini archeologiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.20.10"
    ],
    "descriptionEn": "Technical testing and analysis for archaeological surveys"
  },
  {
    "code": "71.20.19",
    "description": "Altri collaudi e analisi tecniche di prodotti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "71.20.10",
      "86.90.13"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other technical testing and analysis of products"
  },
  {
    "code": "71.20.21",
    "description": "Attività di riconoscimento dell'origine dei prodotti",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "71.20.22"
    ],
    "descriptionEn": "Product origin assessment activities"
  },
  {
    "code": "71.20.22",
    "description": "Revisione periodica a norma di legge dell'idoneità alla circolazione di autoveicoli e motocicli",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "71.20.21 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Periodic road-safety testing of motor vehicles and motorcycles"
  },
  {
    "code": "71.20.29",
    "description": "Altre attività di controllo di qualità e certificazione di prodotti",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "71.20.21 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other quality assessment and certification of products"
  },
  {
    "code": "72.10.10",
    "description": "Ricerca e sviluppo sperimentale nel campo delle biotecnologie",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "72.11.00"
    ],
    "descriptionEn": "Research and experimental development on biotechnology"
  },
  {
    "code": "72.10.21",
    "description": "Ricerca e sviluppo sperimentale nel campo della geologia",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "72.19.01"
    ],
    "descriptionEn": "Research and experimental development on geology"
  },
  {
    "code": "72.10.22",
    "description": "Ricerca e sviluppo sperimentale nel campo della diagnostica per la conservazione dei beni culturali",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "72.19.09"
    ],
    "descriptionEn": "Research and experimental development on conservation science"
  },
  {
    "code": "72.10.29",
    "description": "Ricerca e sviluppo sperimentale nel campo delle altre scienze naturali e dell'ingegneria n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "72.19.09"
    ],
    "descriptionEn": "Other research and experimental development on natural sciences and engineering n.e.c."
  },
  {
    "code": "72.20.01",
    "description": "Ricerca e sviluppo sperimentale nel campo dell'archeologia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "72.20.00",
      "74.90.99"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Research and development on archaeology"
  },
  {
    "code": "72.20.09",
    "description": "Ricerca e sviluppo sperimentale nel campo delle altre scienze sociali e umanistiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "72.20.00"
    ],
    "descriptionEn": "Other activities of research and experimental development on social sciences and humanities"
  },
  {
    "code": "73.11.01",
    "description": "Ideazione di campagne pubblicitarie",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "73.11.01"
    ],
    "descriptionEn": "Creative advertising services"
  },
  {
    "code": "73.11.02",
    "description": "Conduzione di campagne di marketing e altri servizi pubblicitari",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "73.11.02"
    ],
    "descriptionEn": "Conducting marketing campaigns and other advertising services"
  },
  {
    "code": "73.11.03",
    "description": "Attività di influencer marketing",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "73.11.02"
    ],
    "descriptionEn": "Influencer marketing"
  },
  {
    "code": "73.12.00",
    "description": "Attività di concessionarie pubblicitarie",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "73.12.00"
    ],
    "descriptionEn": "Media representation"
  },
  {
    "code": "73.20.00",
    "description": "Ricerche di mercato e sondaggi di opinione",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "73.20.00"
    ],
    "descriptionEn": "Market research and public opinion polling"
  },
  {
    "code": "73.30.01",
    "description": "Attività di rappresentanza di interessi",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "70.21.00"
    ],
    "descriptionEn": "Lobbying activities"
  },
  {
    "code": "73.30.02",
    "description": "Attività di informazione scientifica inerente prodotti farmaceutici e articoli medicali per scopi promozionali",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "74.90.99"
    ],
    "candidatePercentages": [
      40,
      78
    ],
    "descriptionEn": "Activities of sales representatives of pharmaceutical goods for promotion purposes"
  },
  {
    "code": "73.30.03",
    "description": "Attività di promozione di altri prodotti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "70.21.00"
    ],
    "candidatePercentages": [
      40,
      78
    ],
    "descriptionEn": "Activities of sales representatives of other goods for promotion purposes"
  },
  {
    "code": "73.30.09",
    "description": "Pubbliche relazioni e comunicazione n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "70.21.00"
    ],
    "descriptionEn": "Public relations and communication activities n.e.c."
  },
  {
    "code": "74.11.10",
    "description": "Attività di progettazione di prodotti industriali",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.10"
    ],
    "descriptionEn": "Industrial product design activities"
  },
  {
    "code": "74.11.20",
    "description": "Attività di progettazione di moda",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.10"
    ],
    "descriptionEn": "Fashion design activities"
  },
  {
    "code": "74.12.01",
    "description": "Grafica di pagine web",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.21"
    ],
    "descriptionEn": "Graphic design of web pages"
  },
  {
    "code": "74.12.09",
    "description": "Altre attività di progettazione grafica e di comunicazione visiva",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.29"
    ],
    "descriptionEn": "Other graphic design and visual communication activities"
  },
  {
    "code": "74.13.00",
    "description": "Attività di progettazione di interni",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.90"
    ],
    "descriptionEn": "Interior design activities"
  },
  {
    "code": "74.14.01",
    "description": "Attività di progettazione specializzata fornite da disegnatori tecnici",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.30"
    ],
    "descriptionEn": "Specialised design activities provided by draughtsmen"
  },
  {
    "code": "74.14.09",
    "description": "Altre attività di progettazione specializzata n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.10.90"
    ],
    "descriptionEn": "Other specialised design activities n.e.c."
  },
  {
    "code": "74.20.11",
    "description": "Attività fotografiche fornite da fotoreporter",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.20.11"
    ],
    "descriptionEn": "Activities of photojournalists"
  },
  {
    "code": "74.20.12",
    "description": "Attività fotografiche aeree e subacquee",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.20.12"
    ],
    "descriptionEn": "Aerial and underwater photography"
  },
  {
    "code": "74.20.19",
    "description": "Altre attività fotografiche specializzate",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.20.19"
    ],
    "descriptionEn": "Other specialised photographic activities"
  },
  {
    "code": "74.20.20",
    "description": "Attività di sviluppo e stampa e altre attività fotografiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.20.20"
    ],
    "descriptionEn": "Photographic processing and other photographic activities"
  },
  {
    "code": "74.30.00",
    "description": "Attività di traduzione e interpretariato",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.30.00"
    ],
    "descriptionEn": "Translation and interpretation activities"
  },
  {
    "code": "74.91.00",
    "description": "Attività di servizi di intermediazione e marketing di brevetti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "68.20.02",
      "74.90.99"
    ],
    "candidatePercentages": [
      40,
      67,
      78,
      86
    ],
    "descriptionEn": "Patent brokering and marketing service activities"
  },
  {
    "code": "74.99.11",
    "description": "Attività di consulenza agraria fornite da agronomi",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.11"
    ],
    "descriptionEn": "Agricultural consulting activities provided by agronomists"
  },
  {
    "code": "74.99.12",
    "description": "Attività di consulenza agraria fornite da agrotecnici",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.12 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Agricultural consulting activities provided by agrotechnicians"
  },
  {
    "code": "74.99.13",
    "description": "Attività di consulenza agraria fornite da periti agrari",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.12 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Agricultural consulting activities provided by agricultural surveyors"
  },
  {
    "code": "74.99.14",
    "description": "Attività di consulenza agraria fornite da altri economisti specializzati in agricoltura",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.12 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Agricultural consulting activities provided by other agricultural economists"
  },
  {
    "code": "74.99.15",
    "description": "Attività di consulenza agraria viticolo enologica fornite da enologi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "74.90.11",
      "74.90.12 P",
      "74.90.99"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Agricultural wine-growing and wine-making consulting activities provided by oenologists"
  },
  {
    "code": "74.99.16",
    "description": "Attività di consulenza agraria viticolo enologica fornite da enotecnici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "74.90.11",
      "74.90.12 P",
      "74.90.99"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Agricultural wine-growing and wine-making consulting activities provided by wine technicians"
  },
  {
    "code": "74.99.19",
    "description": "Altre attività di consulenza agraria n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.99"
    ],
    "descriptionEn": "Agricultural consulting activities n.e.c."
  },
  {
    "code": "74.99.21",
    "description": "Attività di consulenza in materia di sicurezza e salute dei posti di lavoro",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.21"
    ],
    "descriptionEn": "Consulting in the area of occupational safety and health at the workplace"
  },
  {
    "code": "74.99.29",
    "description": "Altre attività di consulenza in materia di sicurezza",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.29"
    ],
    "descriptionEn": "Other security consulting activities"
  },
  {
    "code": "74.99.31",
    "description": "Attività di consulenza in materia di prevenzione e riduzione dell'inquinamento e di gestione dei rifiuti",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.93 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Consulting in the area of prevention and reduction of pollution and of waste management"
  },
  {
    "code": "74.99.32",
    "description": "Attività di consulenza in materia di gestione delle risorse energetiche, energie rinnovabili ed efficienza energetica",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.93 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Consulting in the area of energy resource management, renewable energy and energy efficiency"
  },
  {
    "code": "74.99.33",
    "description": "Attività di consulenza in materia di gestione delle risorse idriche, minerali e altre risorse naturali per usi differenti da quelli energetici",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "74.90.93 P"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Consulting in the area of management of water, mineral and other natural resources used for non-energy purposes"
  },
  {
    "code": "74.99.41",
    "description": "Attività di consulenza fornite da enotecari e sommelier",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.99"
    ],
    "descriptionEn": "Consulting activities provided by wine merchants and sommeliers"
  },
  {
    "code": "74.99.42",
    "description": "Attività di consulenza in gastronomia",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.99"
    ],
    "descriptionEn": "Consulting activities in gastronomy"
  },
  {
    "code": "74.99.91",
    "description": "Attività tecniche svolte da periti industriali",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.91"
    ],
    "descriptionEn": "Technical consulting provided by industrial experts"
  },
  {
    "code": "74.99.92",
    "description": "Attività di previsione meteorologica",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.92"
    ],
    "descriptionEn": "Weather forecasting activities"
  },
  {
    "code": "74.99.93",
    "description": "Attività di agenzie, agenti e procuratori per lo spettacolo e lo sport",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "74.90.94",
      "74.90.99"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Activities carried out by entertainment and sport agents and agencies on behalf of individuals"
  },
  {
    "code": "74.99.94",
    "description": "Attività di consulenza tecnica in ambito grafologico",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "74.90.99"
    ],
    "descriptionEn": "Technical consulting on graphology"
  },
  {
    "code": "74.99.99",
    "description": "Tutte le altre attività varie professionali, scientifiche e tecniche n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "74.90.93 P",
      "74.90.99"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "All other various professional, scientific and technical activities n.e.c."
  },
  {
    "code": "75.00.00",
    "description": "Servizi veterinari",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "75.00.00"
    ],
    "descriptionEn": "Veterinary activities"
  },
  {
    "code": "77.11.00",
    "description": "Noleggio e leasing operativo di automobili e autoveicoli leggeri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.11.00",
      "77.12.00",
      "77.39.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Rental and leasing of cars and light motor vehicles"
  },
  {
    "code": "77.12.00",
    "description": "Noleggio e leasing operativo di autocarri",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.12.00",
      "77.39.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Rental and leasing of trucks"
  },
  {
    "code": "77.21.01",
    "description": "Noleggio e leasing operativo di biciclette",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.21.01"
    ],
    "descriptionEn": "Rental and leasing of bicycles"
  },
  {
    "code": "77.21.02",
    "description": "Noleggio e leasing operativo di imbarcazioni da diporto senza operatore",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.21.02"
    ],
    "descriptionEn": "Rental and leasing of pleasure boats without operator"
  },
  {
    "code": "77.21.09",
    "description": "Noleggio e leasing operativo di altre attrezzature e articoli sportivi e ricreativi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.21.09"
    ],
    "descriptionEn": "Rental and leasing of other recreational and sports goods"
  },
  {
    "code": "77.22.10",
    "description": "Noleggio e leasing operativo di tessili, articoli di abbigliamento e calzature",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.29.10"
    ],
    "descriptionEn": "Rental and leasing of textiles, wearing apparel and footwear"
  },
  {
    "code": "77.22.90",
    "description": "Noleggio e leasing operativo di altri beni per uso personale e per la casa n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.22.00",
      "77.29.90"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Rental and leasing of other personal and household goods n.e.c."
  },
  {
    "code": "77.31.00",
    "description": "Noleggio e leasing operativo di macchine e attrezzature agricole",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.31.00"
    ],
    "descriptionEn": "Rental and leasing of agricultural machinery and equipment"
  },
  {
    "code": "77.32.00",
    "description": "Noleggio e leasing operativo di macchine e attrezzature per lavori edili e di ingegneria civile",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.32.00"
    ],
    "descriptionEn": "Rental and leasing of construction and civil engineering machinery and equipment"
  },
  {
    "code": "77.33.00",
    "description": "Noleggio e leasing operativo di macchine, attrezzature e computer per ufficio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.33.00"
    ],
    "descriptionEn": "Rental and leasing of office machinery, equipment and computers"
  },
  {
    "code": "77.34.00",
    "description": "Noleggio e leasing operativo di mezzi di trasporto marittimi, fluviali e lacustri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.34.00"
    ],
    "descriptionEn": "Rental and leasing of water transport equipment"
  },
  {
    "code": "77.35.00",
    "description": "Noleggio e leasing operativo di mezzi di trasporto aereo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.35.00"
    ],
    "descriptionEn": "Rental and leasing of air transport equipment"
  },
  {
    "code": "77.39.10",
    "description": "Noleggio e leasing operativo di altri mezzi di trasporto terrestre",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.39.10"
    ],
    "descriptionEn": "Rental and leasing of other land transport equipment"
  },
  {
    "code": "77.39.91",
    "description": "Noleggio e leasing operativo di apparecchi di sollevamento e movimentazione merci",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.39.93"
    ],
    "descriptionEn": "Rental and leasing of lifting and handling equipment"
  },
  {
    "code": "77.39.92",
    "description": "Noleggio e leasing operativo di strutture e attrezzature per manifestazioni e spettacoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.39.94",
      "90.02.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Rental and leasing of furniture and equipment for events"
  },
  {
    "code": "77.39.99",
    "description": "Noleggio e leasing operativo di altre macchine, attrezzature e beni materiali vari n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.39.91",
      "77.39.92",
      "77.39.99"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Rental and leasing of other various machinery, equipment and tangible goods n.e.c."
  },
  {
    "code": "77.40.00",
    "description": "Concessione dei diritti di sfruttamento di proprietà intellettuale, escluse le opere soggette a diritto d'autore",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "77.40.00"
    ],
    "descriptionEn": "Leasing of intellectual property and similar products, except copyrighted works"
  },
  {
    "code": "77.51.00",
    "description": "Attività di servizi di intermediazione per il noleggio e il leasing operativo di automobili, autocaravan e rimorchi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "79.11.00",
      "79.90.19",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for rental and leasing of cars, motorhomes and trailers"
  },
  {
    "code": "77.52.00",
    "description": "Attività di servizi di intermediazione per il noleggio e il leasing operativo di altri beni materiali e beni immateriali non finanziari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for rental and leasing of other tangible goods and non-financial intangible assets"
  },
  {
    "code": "78.10.00",
    "description": "Attività di agenzie di collocamento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "78.10.00"
    ],
    "descriptionEn": "Activities of employment placement agencies"
  },
  {
    "code": "78.20.00",
    "description": "Attività di agenzie di lavoro interinale e altre attività di fornitura di risorse umane",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "78.20.00",
      "78.30.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Temporary employment agency activities and other human resource provisions"
  },
  {
    "code": "79.11.00",
    "description": "Attività di agenzie di viaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "79.11.00"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Travel agency activities"
  },
  {
    "code": "79.12.00",
    "description": "Attività di tour operator",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.12.00"
    ],
    "descriptionEn": "Tour operator activities"
  },
  {
    "code": "79.90.01",
    "description": "Servizi di guida turistica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.90.20"
    ],
    "descriptionEn": "Activities of tourist guides"
  },
  {
    "code": "79.90.02",
    "description": "Servizi di accompagnamento in ambiente naturale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.90.20"
    ],
    "descriptionEn": "Activities of nature guides"
  },
  {
    "code": "79.90.03",
    "description": "Altri servizi di accompagnamento turistico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.90.20"
    ],
    "descriptionEn": "Activities of tour guides"
  },
  {
    "code": "79.90.04",
    "description": "Altre attività di assistenza turistica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.90.19"
    ],
    "descriptionEn": "Other visitor assistance services"
  },
  {
    "code": "80.01.11",
    "description": "Attività di investigazione in ambito privato",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "80.30.00"
    ],
    "descriptionEn": "Investigation activities in the private field"
  },
  {
    "code": "80.01.12",
    "description": "Attività di investigazione in ambito aziendale e commerciale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "80.30.00"
    ],
    "descriptionEn": "Investigation activities in the commercial field"
  },
  {
    "code": "80.01.13",
    "description": "Attività di investigazione in ambito assicurativo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "80.30.00"
    ],
    "descriptionEn": "Investigation activities in the insurance field"
  },
  {
    "code": "80.01.14",
    "description": "Attività di investigazione in ambito legale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "80.30.00"
    ],
    "descriptionEn": "Investigation activities in the legal field"
  },
  {
    "code": "80.01.21",
    "description": "Attività di vigilanza privata non armata",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "80.10.00"
    ],
    "descriptionEn": "Private unarmed security activities"
  },
  {
    "code": "80.01.29",
    "description": "Altre attività di vigilanza privata",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "80.10.00",
      "80.20.00"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other private security activities"
  },
  {
    "code": "80.09.00",
    "description": "Attività di vigilanza n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "74.90.29",
      "80.20.00"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Security activities n.e.c."
  },
  {
    "code": "81.10.00",
    "description": "Attività di servizi integrati agli edifici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.10.00"
    ],
    "descriptionEn": "Combined facilities support activities"
  },
  {
    "code": "81.21.00",
    "description": "Attività di pulizia generale di edifici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "81.21.00",
      "96.09.01"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "General cleaning of buildings"
  },
  {
    "code": "81.22.01",
    "description": "Attività di sterilizzazione di attrezzature mediche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.22.01"
    ],
    "descriptionEn": "Sterilisation activities of medical equipment"
  },
  {
    "code": "81.22.09",
    "description": "Altre attività di pulizia di edifici e pulizia industriale n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "43.39.09",
      "43.99.01",
      "81.22.02"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Other building and industrial cleaning activities n.e.c."
  },
  {
    "code": "81.23.10",
    "description": "Attività di sanificazione, disinfezione e disinfestazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.29.10"
    ],
    "descriptionEn": "Sanitising, disinfecting and exterminating activities"
  },
  {
    "code": "81.23.91",
    "description": "Pulitura delle strade e rimozione di neve e ghiaccio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.29.91"
    ],
    "descriptionEn": "Street sweeping and snow and ice removal"
  },
  {
    "code": "81.23.99",
    "description": "Altre attività di pulizia varie n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.29.99"
    ],
    "descriptionEn": "Other various cleaning activities n.e.c."
  },
  {
    "code": "81.30.00",
    "description": "Attività di servizi per la cura del paesaggio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "81.30.00"
    ],
    "descriptionEn": "Landscape service activities"
  },
  {
    "code": "82.10.00",
    "description": "Attività amministrative e di supporto per le funzioni di ufficio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "70.10.00",
      "70.22.09",
      "82.11.01",
      "82.11.02",
      "82.19.01",
      "82.19.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Office administrative and support activities"
  },
  {
    "code": "82.20.00",
    "description": "Attività dei call center",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.20.00"
    ],
    "descriptionEn": "Activities of call centres"
  },
  {
    "code": "82.30.01",
    "description": "Organizzazione di conferenze e congressi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.30.00"
    ],
    "descriptionEn": "Organisation of conferences and congresses"
  },
  {
    "code": "82.30.02",
    "description": "Organizzazione di fiere commerciali e di affari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.30.00"
    ],
    "descriptionEn": "Organisation of business and trade shows"
  },
  {
    "code": "82.30.03",
    "description": "Organizzazione di convegni ed eventi aziendali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.30.00"
    ],
    "descriptionEn": "Organisation of conventions and company events"
  },
  {
    "code": "82.30.04",
    "description": "Organizzazione di mercati agricoli e fiere dell'artigianato",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.30.00"
    ],
    "descriptionEn": "Organisation of farmers' markets and craft fairs"
  },
  {
    "code": "82.30.09",
    "description": "Organizzazione di altri eventi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.30.00"
    ],
    "descriptionEn": "Organisation of other events"
  },
  {
    "code": "82.40.01",
    "description": "Attività di servizi di prenotazione di biglietti per spettacoli teatrali, sportivi e altri spettacoli di intrattenimento e divertimento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "79.90.11"
    ],
    "descriptionEn": "Reservation services for theatrical, sport, amusement and entertainment tickets"
  },
  {
    "code": "82.40.09",
    "description": "Altre attività di servizi di intermediazione per servizi di supporto alle imprese n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.10",
      "82.99.20",
      "82.99.30",
      "82.99.40",
      "82.99.91",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Other intermediation service activities for business support service activities n.e.c."
  },
  {
    "code": "82.91.10",
    "description": "Attività di recupero crediti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "82.91.10",
      "82.99.10"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of collection agencies"
  },
  {
    "code": "82.91.20",
    "description": "Attività di raccolta e fornitura di informazioni commerciali e di rating",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.91.20"
    ],
    "descriptionEn": "Activities of credit bureaus and rating agencies"
  },
  {
    "code": "82.92.10",
    "description": "Attività di imballaggio di generi alimentari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.92.10"
    ],
    "descriptionEn": "Packaging activities of beverages and food"
  },
  {
    "code": "82.92.20",
    "description": "Attività di imballaggio di generi non alimentari",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.92.20"
    ],
    "descriptionEn": "Packaging activities of other goods"
  },
  {
    "code": "82.99.11",
    "description": "Fornitura di assistenza per la registrazione di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.99.40"
    ],
    "descriptionEn": "Providing assistance in motor vehicle registration"
  },
  {
    "code": "82.99.19",
    "description": "Richiesta certificati e disbrigo pratiche n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.99.40"
    ],
    "descriptionEn": "Requesting certificates and handling practices n.e.c."
  },
  {
    "code": "82.99.91",
    "description": "Rilevamento del consumo di calore e acqua calda",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.99.99"
    ],
    "descriptionEn": "Reading of consumption of heat and hot water"
  },
  {
    "code": "82.99.99",
    "description": "Tutti gli altri servizi vari di supporto alle imprese n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "82.99.30",
      "82.99.91",
      "82.99.99"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "All other various business support service activities n.e.c."
  },
  {
    "code": "84.11.10",
    "description": "Attività degli organi legislativi ed esecutivi e delle amministrazioni centrali e locali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.11.10"
    ],
    "descriptionEn": "Activities of executive, legislative and fiscal administration of central, regional and local bodies"
  },
  {
    "code": "84.11.20",
    "description": "Servizi di gestione esattoriale per conto terzi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "82.99.10"
    ],
    "descriptionEn": "Tax collection services on behalf of third parties"
  },
  {
    "code": "84.11.30",
    "description": "Attività di pianificazione generale e servizi statistici generali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.11.20"
    ],
    "descriptionEn": "Activities of overall planning and statistical services"
  },
  {
    "code": "84.12.10",
    "description": "Regolamentazione dei servizi di assistenza sanitaria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.12.10"
    ],
    "descriptionEn": "Regulation of health care services"
  },
  {
    "code": "84.12.20",
    "description": "Regolamentazione dei servizi di istruzione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.12.20"
    ],
    "descriptionEn": "Regulation of education services"
  },
  {
    "code": "84.12.30",
    "description": "Regolamentazione dei servizi per l'edilizia abitativa e la tutela dell'ambiente",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.12.30"
    ],
    "descriptionEn": "Regulation of housing and environmental protection services"
  },
  {
    "code": "84.12.40",
    "description": "Regolamentazione dei servizi culturali e di altri servizi sociali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.12.40"
    ],
    "descriptionEn": "Regulation of cultural services and other social services"
  },
  {
    "code": "84.13.10",
    "description": "Regolamentazione dei servizi connessi a agricoltura, silvicoltura, caccia e pesca",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.13.20"
    ],
    "descriptionEn": "Regulation of agriculture-, forestry-, fishing- and hunting-related services"
  },
  {
    "code": "84.13.20",
    "description": "Regolamentazione dei servizi connessi a combustibili ed energia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.13.10"
    ],
    "descriptionEn": "Regulation of fuel- and energy-related services"
  },
  {
    "code": "84.13.30",
    "description": "Regolamentazione dei servizi connessi a industrie estrattive e risorse minerarie, industrie manifatturiere e di costruzione",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "84.13.30",
      "84.13.40",
      "84.13.50"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Regulation of mining- and mineral resources-, manufacturing- and construction-related services"
  },
  {
    "code": "84.13.40",
    "description": "Regolamentazione dei servizi connessi a trasporti e comunicazioni",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "52.21.90",
      "84.13.60"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Regulation of transport- and communications-related services"
  },
  {
    "code": "84.13.50",
    "description": "Regolamentazione dei servizi connessi a commercio, servizi di alloggio e ristorazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.13.70"
    ],
    "descriptionEn": "Regulation of services related to the distributive and catering trades, hotels and restaurants"
  },
  {
    "code": "84.13.60",
    "description": "Regolamentazione dei servizi connessi al turismo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.13.80"
    ],
    "descriptionEn": "Regulation of services tourism-related"
  },
  {
    "code": "84.13.90",
    "description": "Regolamentazione di altri servizi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.13.90"
    ],
    "descriptionEn": "Regulation of other services"
  },
  {
    "code": "84.21.00",
    "description": "Affari esteri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.21.00"
    ],
    "descriptionEn": "Foreign affairs"
  },
  {
    "code": "84.22.00",
    "description": "Difesa nazionale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.22.00"
    ],
    "descriptionEn": "Defence activities"
  },
  {
    "code": "84.23.00",
    "description": "Giustizia e attività giudiziarie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.23.00"
    ],
    "descriptionEn": "Justice and judicial activities"
  },
  {
    "code": "84.24.10",
    "description": "Ordine pubblico e sicurezza nazionale delle Forze dell'Ordine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.24.00"
    ],
    "descriptionEn": "Public order and national security of the Forces of Law and Order"
  },
  {
    "code": "84.24.20",
    "description": "Attività di supporto all'ordine pubblico e alla sicurezza nazionale fornite dalla Protezione Civile",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.25.20"
    ],
    "descriptionEn": "Public order and national security support activities provided by Civil Protection"
  },
  {
    "code": "84.25.00",
    "description": "Servizi antincendio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "84.25.10",
      "93.29.20",
      "96.09.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Fire service activities"
  },
  {
    "code": "84.30.00",
    "description": "Assicurazione sociale obbligatoria",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "84.30.00"
    ],
    "descriptionEn": "Compulsory social security activities"
  },
  {
    "code": "85.10.00",
    "description": "Istruzione prescolastica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "85.10.00",
      "88.91.00"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Pre-primary education"
  },
  {
    "code": "85.20.00",
    "description": "Istruzione primaria",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.20.00"
    ],
    "descriptionEn": "Primary education"
  },
  {
    "code": "85.31.10",
    "description": "Istruzione secondaria di formazione generale di primo grado",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.31.10"
    ],
    "descriptionEn": "Lower general secondary education"
  },
  {
    "code": "85.31.20",
    "description": "Istruzione secondaria di formazione generale di secondo grado",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.31.20"
    ],
    "descriptionEn": "Upper general secondary education"
  },
  {
    "code": "85.32.01",
    "description": "Istruzione secondaria professionale erogata da scuole di vela e navigazione",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.32.01"
    ],
    "descriptionEn": "Vocational secondary education provided by sailing and shipping schools"
  },
  {
    "code": "85.32.02",
    "description": "Istruzione secondaria professionale erogata da scuole di volo",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.32.02"
    ],
    "descriptionEn": "Vocational secondary education provided by flying schools"
  },
  {
    "code": "85.32.03",
    "description": "Istruzione secondaria professionale erogata da scuole di guida",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.32.03"
    ],
    "descriptionEn": "Vocational secondary education provided by driving schools"
  },
  {
    "code": "85.32.09",
    "description": "Altra istruzione secondaria professionale n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.32.09"
    ],
    "descriptionEn": "Other vocational secondary education n.e.c."
  },
  {
    "code": "85.33.00",
    "description": "Istruzione post-secondaria non terziaria",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.41.00"
    ],
    "descriptionEn": "Post-secondary non-tertiary education"
  },
  {
    "code": "85.40.10",
    "description": "Istruzione terziaria non universitaria professionale",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.42.00"
    ],
    "descriptionEn": "Short-cycle tertiary education"
  },
  {
    "code": "85.40.20",
    "description": "Istruzione terziaria universitaria di primo, secondo e terzo ciclo e a ciclo unico",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.42.00"
    ],
    "descriptionEn": "Other tertiary education"
  },
  {
    "code": "85.51.01",
    "description": "Insegnamento di pilates fornito da insegnanti e istruttori indipendenti",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.51.00"
    ],
    "descriptionEn": "Pilates instruction by individual teachers and trainers"
  },
  {
    "code": "85.51.09",
    "description": "Formazione sportiva e ricreativa n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "85.51.00",
      "85.59.10"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Sports and recreation education n.e.c."
  },
  {
    "code": "85.52.01",
    "description": "Corsi di danza",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.52.01"
    ],
    "descriptionEn": "Dance instruction"
  },
  {
    "code": "85.52.02",
    "description": "Attività di educazione al patrimonio culturale",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.52.09"
    ],
    "descriptionEn": "Cultural heritage education"
  },
  {
    "code": "85.52.09",
    "description": "Altra formazione culturale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "85.52.09",
      "85.59.10"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other cultural education"
  },
  {
    "code": "85.53.00",
    "description": "Attività di scuole guida",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.53.00"
    ],
    "descriptionEn": "Driving school activities"
  },
  {
    "code": "85.59.10",
    "description": "Corsi di lingua straniera",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.59.30"
    ],
    "descriptionEn": "Foreign language instruction"
  },
  {
    "code": "85.59.20",
    "description": "Corsi di formazione e corsi di aggiornamento professionale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "85.59.20",
      "85.59.90"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Computer training and professional examination review courses"
  },
  {
    "code": "85.59.30",
    "description": "Altri servizi di istruzione e formazione n.c.a. forniti da università popolari",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.59.10"
    ],
    "descriptionEn": "Other education n.e.c. provided by the so-called università popolari"
  },
  {
    "code": "85.59.91",
    "description": "Corsi di educazione consapevole attraverso il movimento",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.59.90"
    ],
    "descriptionEn": "Courses of awareness through movement"
  },
  {
    "code": "85.59.99",
    "description": "Tutti gli altri servizi vari di istruzione e formazione n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.59.90"
    ],
    "descriptionEn": "All other various educational activities n.e.c."
  },
  {
    "code": "85.61.00",
    "description": "Attività di servizi di intermediazione per corsi e tutor",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for courses and tutors"
  },
  {
    "code": "85.69.01",
    "description": "Consulenza scolastica e servizi di orientamento scolastico",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.60.01"
    ],
    "descriptionEn": "Educational guidance counselling activities"
  },
  {
    "code": "85.69.09",
    "description": "Altri servizi vari di supporto all'istruzione e formazione n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.60.09"
    ],
    "descriptionEn": "Other educational support activities n.e.c."
  },
  {
    "code": "86.10.00",
    "description": "Attività ospedaliere",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.10.10",
      "86.10.20",
      "86.10.30",
      "86.10.40",
      "86.22.02"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Hospital activities"
  },
  {
    "code": "86.21.00",
    "description": "Attività di medicina generale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.21.00",
      "86.22.02"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "General medical practice activities"
  },
  {
    "code": "86.22.01",
    "description": "Trattamenti di chirurgia estetica",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.22.02",
      "86.22.06"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Cosmetic surgery activities"
  },
  {
    "code": "86.22.02",
    "description": "Altre attività di medicina specialistica svolte da medici specialisti indipendenti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.22.01",
      "86.22.02",
      "86.22.09"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Other medical specialists activities by medical specialists and surgeons"
  },
  {
    "code": "86.22.03",
    "description": "Altre attività di medicina specialistica svolte presso cliniche e centri specialistici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.22.02",
      "86.22.03",
      "86.22.04",
      "86.22.09",
      "86.90.41",
      "96.04.10"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Other medical specialists activities by dedicated centres or day clinics"
  },
  {
    "code": "86.23.00",
    "description": "Attività odontoiatriche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.23.00"
    ],
    "descriptionEn": "Dental practice care activities"
  },
  {
    "code": "86.91.01",
    "description": "Attività di diagnostica per immagini",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.11"
    ],
    "descriptionEn": "Diagnostic imaging services"
  },
  {
    "code": "86.91.02",
    "description": "Attività di laboratorio medico",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.12"
    ],
    "descriptionEn": "Medical laboratory activities"
  },
  {
    "code": "86.92.00",
    "description": "Trasporto di pazienti in ambulanza",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.42"
    ],
    "descriptionEn": "Patient transportation by ambulance"
  },
  {
    "code": "86.93.00",
    "description": "Attività di psicologi e psicoterapeuti, esclusi i medici",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.30"
    ],
    "descriptionEn": "Activities of psychologists and psychotherapists, except medical doctors"
  },
  {
    "code": "86.94.01",
    "description": "Attività infermieristiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.29"
    ],
    "descriptionEn": "Nursing activities"
  },
  {
    "code": "86.94.02",
    "description": "Attività ostetriche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.29"
    ],
    "descriptionEn": "Midwifery activities"
  },
  {
    "code": "86.95.00",
    "description": "Attività di fisioterapia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.90.21",
      "86.90.29"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Physiotherapy activities"
  },
  {
    "code": "86.96.01",
    "description": "Chinesiologia",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "86.90.29"
    ],
    "descriptionEn": "Kinesiology"
  },
  {
    "code": "86.96.09",
    "description": "Attività di medicine complementari e alternative n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.22.05",
      "86.90.29"
    ],
    "candidatePercentages": [
      78
    ],
    "descriptionEn": "Traditional, complementary and alternative medicine activities n.e.c."
  },
  {
    "code": "86.97.00",
    "description": "Attività di servizi di intermediazione per attività mediche, odontoiatriche e altri servizi per la salute umana",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for medical, dental and other human health services"
  },
  {
    "code": "86.99.01",
    "description": "Tecniche di trattamento del corpo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.90.42",
      "96.09.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Body treatment techniques"
  },
  {
    "code": "86.99.02",
    "description": "Danza-movimento terapia",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.90.42",
      "96.09.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Dance and movement therapy"
  },
  {
    "code": "86.99.03",
    "description": "Attività di psicomotricità",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.90.29",
      "96.09.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Psychomotor activities"
  },
  {
    "code": "86.99.09",
    "description": "Altre attività varie per la salute umana n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "86.90.29",
      "86.90.42",
      "96.09.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Other various human health activities n.e.c."
  },
  {
    "code": "87.10.00",
    "description": "Attività di assistenza infermieristica residenziale",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "87.10.00"
    ],
    "descriptionEn": "Residential nursing care activities"
  },
  {
    "code": "87.20.00",
    "description": "Attività di assistenza residenziale per persone affette da disturbi mentali o abuso di sostanze",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "87.20.00"
    ],
    "descriptionEn": "Residential care activities for persons living with or having a diagnosis of a mental illness or substance abuse"
  },
  {
    "code": "87.30.00",
    "description": "Attività di assistenza residenziale per anziani o persone con disabilità fisiche",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "87.30.00"
    ],
    "descriptionEn": "Residential care activities for older persons or persons with physical disabilities"
  },
  {
    "code": "87.91.00",
    "description": "Attività di servizi di intermediazione per attività di assistenza residenziale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for residential care activities"
  },
  {
    "code": "87.99.00",
    "description": "Altre attività di assistenza residenziale n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "87.90.00"
    ],
    "descriptionEn": "Other residential care activities n.e.c."
  },
  {
    "code": "88.10.00",
    "description": "Attività di assistenza sociale non residenziale per anziani o persone con disabilità",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "88.10.00",
      "96.09.09"
    ],
    "candidatePercentages": [
      67,
      78
    ],
    "descriptionEn": "Social work activities without accommodation for older persons or persons with disabilities"
  },
  {
    "code": "88.91.00",
    "description": "Attività di assistenza diurna per l'infanzia",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.91.00"
    ],
    "descriptionEn": "Child day-care activities"
  },
  {
    "code": "88.99.01",
    "description": "Servizi di counselling",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.99.00"
    ],
    "descriptionEn": "Counselling services"
  },
  {
    "code": "88.99.02",
    "description": "Consulenza familiare",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.99.00"
    ],
    "descriptionEn": "Marriage and family guidance"
  },
  {
    "code": "88.99.03",
    "description": "Mediazione culturale e interculturale",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.99.00"
    ],
    "descriptionEn": "Cultural and intercultural mediation activities"
  },
  {
    "code": "88.99.04",
    "description": "Altre attività di assistenza sociale non residenziale fornite da pedagogisti",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.99.00"
    ],
    "descriptionEn": "Social work activities without accommodation provided by pedagogues"
  },
  {
    "code": "88.99.09",
    "description": "Altre attività varie di assistenza sociale non residenziale n.c.a.",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "88.99.00"
    ],
    "descriptionEn": "Other various social work activities without accommodation n.e.c."
  },
  {
    "code": "90.11.01",
    "description": "Attività di giornalisti indipendenti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.01"
    ],
    "descriptionEn": "Activities of independent journalists"
  },
  {
    "code": "90.11.02",
    "description": "Attività di blogger indipendenti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.09"
    ],
    "descriptionEn": "Activities of independent bloggers"
  },
  {
    "code": "90.11.09",
    "description": "Altre attività di creazione letteraria e composizione musicale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.09"
    ],
    "descriptionEn": "Other literary creation and musical composition activities"
  },
  {
    "code": "90.12.00",
    "description": "Attività di creazione di arti visive",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.09"
    ],
    "descriptionEn": "Visual arts creation activities"
  },
  {
    "code": "90.13.00",
    "description": "Altre attività di creazione artistica",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.09"
    ],
    "descriptionEn": "Other arts creation activities"
  },
  {
    "code": "90.20.01",
    "description": "Attività nel campo della recitazione",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.01.01"
    ],
    "descriptionEn": "Activities of acting"
  },
  {
    "code": "90.20.09",
    "description": "Altre attività di arti performative e rappresentazioni artistiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.01.09"
    ],
    "descriptionEn": "Other activities of performing arts"
  },
  {
    "code": "90.31.00",
    "description": "Gestione di strutture e spazi per le arti",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.04.00"
    ],
    "descriptionEn": "Operation of arts facilities and sites"
  },
  {
    "code": "90.39.01",
    "description": "Attività nel campo della regia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.02.02"
    ],
    "descriptionEn": "Activities of directing"
  },
  {
    "code": "90.39.09",
    "description": "Altre attività di supporto alle arti performative e alle rappresentazioni artistiche n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "90.02.01",
      "90.02.09",
      "90.03.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other support activities to arts and performing arts n.e.c."
  },
  {
    "code": "91.11.00",
    "description": "Attività di biblioteche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.01.00"
    ],
    "descriptionEn": "Library activities"
  },
  {
    "code": "91.12.00",
    "description": "Attività di archivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.01.00"
    ],
    "descriptionEn": "Archive activities"
  },
  {
    "code": "91.21.00",
    "description": "Attività di musei e collezioni",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.02.00"
    ],
    "descriptionEn": "Museum and collection activities"
  },
  {
    "code": "91.22.00",
    "description": "Attività di luoghi e monumenti storici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.03.00"
    ],
    "descriptionEn": "Historical site and monument activities"
  },
  {
    "code": "91.30.01",
    "description": "Conservazione e restauro del patrimonio culturale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "33.19.09",
      "41.20.00",
      "90.03.02"
    ],
    "candidatePercentages": [
      67,
      86
    ],
    "descriptionEn": "Conservation and restoration of cultural heritage"
  },
  {
    "code": "91.30.02",
    "description": "Creazione e gestione di apparecchiature multimediali per l'accompagnamento alle visite in musei e altri siti culturali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "90.03.02"
    ],
    "descriptionEn": "Creation and operation of multimedia equipment adapted for tours in museums and other cultural sites"
  },
  {
    "code": "91.30.09",
    "description": "Altre attività di supporto al patrimonio culturale",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "90.03.02",
      "90.03.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other support activities for cultural heritage"
  },
  {
    "code": "91.41.00",
    "description": "Attività di orti botanici e giardini zoologici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.04.00"
    ],
    "descriptionEn": "Botanical and zoological garden activities"
  },
  {
    "code": "91.42.00",
    "description": "Attività di riserve e parchi naturali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "91.04.00"
    ],
    "descriptionEn": "Nature reserve activities"
  },
  {
    "code": "92.00.01",
    "description": "Gestione di apparecchi che consentono vincite in denaro funzionanti a moneta o a gettone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "92.00.02"
    ],
    "descriptionEn": "Operation (exploitation) of coin- or token-operated gambling machines"
  },
  {
    "code": "92.00.09",
    "description": "Altre attività di scommesse, lotterie e altri giochi d'azzardo",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "92.00.01",
      "92.00.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other gambling and betting activities"
  },
  {
    "code": "93.11.10",
    "description": "Gestione di piscine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.11.20"
    ],
    "descriptionEn": "Operation of swimming pools"
  },
  {
    "code": "93.11.90",
    "description": "Gestione di altri impianti sportivi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "93.11.10",
      "93.11.30",
      "93.11.90",
      "93.29.90 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Operation of other sports facilities"
  },
  {
    "code": "93.12.00",
    "description": "Attività dei club sportivi",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "93.11.90",
      "93.12.00",
      "93.29.90 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of sports clubs"
  },
  {
    "code": "93.13.01",
    "description": "Attività di studi di yoga, pilates e Tai Chi",
    "status": "mapped",
    "coefficientPercent": 78,
    "category": "Professional, scientific, technical, health, education, financial and insurance activities",
    "legacyCodes": [
      "85.51.00"
    ],
    "descriptionEn": "Activities of yoga, pilates and tai chi studios"
  },
  {
    "code": "93.13.09",
    "description": "Altre attività dei centri di fitness",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.13.00"
    ],
    "descriptionEn": "Other activities of fitness centres"
  },
  {
    "code": "93.19.10",
    "description": "Attività di organizzazioni ed enti sportivi e promozione di eventi sportivi",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.19.10"
    ],
    "descriptionEn": "Activities of sport governing bodies and activities related to promotion of sporting events"
  },
  {
    "code": "93.19.91",
    "description": "Attività di ricarica di bombole per attività subacquee",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.19.91"
    ],
    "descriptionEn": "Refilling of scuba diving tanks activities"
  },
  {
    "code": "93.19.92",
    "description": "Attività di guida alpina",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.19.92"
    ],
    "descriptionEn": "Activities of mountain guides"
  },
  {
    "code": "93.19.93",
    "description": "Attività di guida di pesca",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.19.99"
    ],
    "descriptionEn": "Activities of fishing guides"
  },
  {
    "code": "93.19.99",
    "description": "Altre attività sportive varie n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "93.11.90",
      "93.19.99",
      "93.29.90 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other various sports activities n.e.c."
  },
  {
    "code": "93.21.00",
    "description": "Attività dei parchi di divertimento e dei parchi tematici",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "93.21.00 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of amusement parks and theme parks"
  },
  {
    "code": "93.29.10",
    "description": "Gestione di piste e sale da ballo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.29.10"
    ],
    "descriptionEn": "Operation of dance floors and ballrooms"
  },
  {
    "code": "93.29.20",
    "description": "Gestione di stabilimenti balneari",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "77.21.09",
      "93.29.20"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Operation of bathing beaches"
  },
  {
    "code": "93.29.30",
    "description": "Gestione di apparecchi da intrattenimento che non consentono vincite in denaro funzionanti a moneta o a gettone",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "93.29.30"
    ],
    "descriptionEn": "Operation of coin-operated or token-operated non-money-winning amusement machines"
  },
  {
    "code": "93.29.91",
    "description": "Gestione di attrazioni e attività di spettacolo in forma itinerante",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "93.21.00 P",
      "93.29.90 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Non-permanent and non-site-based operation of a variety of attractions"
  },
  {
    "code": "93.29.99",
    "description": "Altre attività varie di intrattenimento e divertimento n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "82.30.00",
      "93.11.90",
      "93.19.10",
      "93.19.99",
      "93.29.90 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Other various amusement and recreation activities n.e.c."
  },
  {
    "code": "94.11.00",
    "description": "Attività di organizzazioni di imprese e dei datori di lavoro",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.11.00"
    ],
    "descriptionEn": "Activities of business and employers membership organisations"
  },
  {
    "code": "94.12.10",
    "description": "Attività di ordini e collegi professionali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.12.10"
    ],
    "descriptionEn": "Activities of professional membership organisations whose membership as members is essential for the practice of the profession"
  },
  {
    "code": "94.12.20",
    "description": "Attività di associazioni professionali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.12.20"
    ],
    "descriptionEn": "Activities of other professional membership organisations"
  },
  {
    "code": "94.20.00",
    "description": "Attività dei sindacati di lavoratori",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.20.00"
    ],
    "descriptionEn": "Activities of trade unions"
  },
  {
    "code": "94.91.00",
    "description": "Attività delle organizzazioni religiose",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.91.00"
    ],
    "descriptionEn": "Activities of religious organisations"
  },
  {
    "code": "94.92.00",
    "description": "Attività delle organizzazioni politiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.92.00"
    ],
    "descriptionEn": "Activities of political organisations"
  },
  {
    "code": "94.99.10",
    "description": "Attività di organizzazioni associative per la tutela degli interessi e dei diritti dei cittadini",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.10"
    ],
    "descriptionEn": "Activities of organisations for the protection of citizens and consumers"
  },
  {
    "code": "94.99.20",
    "description": "Attività di organizzazioni associative culturali e ricreative",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.20"
    ],
    "descriptionEn": "Activities of cultural and recreational organisations"
  },
  {
    "code": "94.99.30",
    "description": "Attività di organizzazioni associative a scopo patriottico",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.30"
    ],
    "descriptionEn": "Activities of organisations for patriotic purposes"
  },
  {
    "code": "94.99.40",
    "description": "Attività di organizzazioni associative per la cooperazione internazionale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.40"
    ],
    "descriptionEn": "Activities of international cooperation and solidarity organisations"
  },
  {
    "code": "94.99.50",
    "description": "Attività di organizzazioni associative filantropiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.50"
    ],
    "descriptionEn": "Activities of philanthropic and voluntarism promotion organisations"
  },
  {
    "code": "94.99.60",
    "description": "Attività di organizzazioni associative per la promozione e la difesa degli animali e dell'ambiente",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.60"
    ],
    "descriptionEn": "Activities of organisations for the protection of environmental and animals"
  },
  {
    "code": "94.99.90",
    "description": "Attività di altre organizzazioni associative varie n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "94.99.90"
    ],
    "descriptionEn": "Activities of other various membership organisations n.e.c."
  },
  {
    "code": "95.10.10",
    "description": "Riparazione e manutenzione di computer e periferiche",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.11.00"
    ],
    "descriptionEn": "Repair and maintenance of computers and peripheral equipment"
  },
  {
    "code": "95.10.21",
    "description": "Riparazione e manutenzione di telefoni e tablet",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.12.01"
    ],
    "descriptionEn": "Repair and maintenance of telephones and tablets"
  },
  {
    "code": "95.10.29",
    "description": "Riparazione e manutenzione di altre apparecchiature per le comunicazioni",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.12.09"
    ],
    "descriptionEn": "Repair and maintenance of other communication equipment"
  },
  {
    "code": "95.21.00",
    "description": "Riparazione e manutenzione di prodotti di elettronica di consumo",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.21.00"
    ],
    "descriptionEn": "Repair and maintenance of consumer electronics"
  },
  {
    "code": "95.22.01",
    "description": "Riparazione e manutenzione di elettrodomestici",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.22.01"
    ],
    "descriptionEn": "Repair and maintenance of household appliances"
  },
  {
    "code": "95.22.02",
    "description": "Riparazione e manutenzione di articoli per la casa e il giardinaggio",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "95.22.01",
      "95.22.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of home and garden equipment"
  },
  {
    "code": "95.23.00",
    "description": "Riparazione e manutenzione di calzature e articoli in pelle",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.23.00"
    ],
    "descriptionEn": "Repair and maintenance of footwear and leather goods"
  },
  {
    "code": "95.24.01",
    "description": "Rivestimento di mobili e oggetti di arredamento per la casa imbottiti",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "95.24.01",
      "95.24.02"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Reupholstering of furniture and home furnishings"
  },
  {
    "code": "95.24.09",
    "description": "Altre attività di riparazione e manutenzione di mobili e di oggetti di arredamento per la casa",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.24.01"
    ],
    "descriptionEn": "Other repair and maintenance of furniture and home furnishings"
  },
  {
    "code": "95.25.00",
    "description": "Riparazione e manutenzione di orologi e gioielli",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.25.00"
    ],
    "descriptionEn": "Repair and maintenance of watches, clocks and jewellery"
  },
  {
    "code": "95.29.10",
    "description": "Riparazione e accordatura di strumenti musicali non storici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "95.29.01",
      "95.29.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and tuning of non-historical musical instruments"
  },
  {
    "code": "95.29.21",
    "description": "Riparazione e manutenzione di biciclette",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.29.02"
    ],
    "descriptionEn": "Repair and maintenance of bicycles"
  },
  {
    "code": "95.29.22",
    "description": "Riparazione e manutenzione di articoli sportivi e attrezzature da campeggio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.29.02"
    ],
    "descriptionEn": "Repair and maintenance of sporting goods and camping equipment"
  },
  {
    "code": "95.29.30",
    "description": "Riparazione e modifica di articoli di abbigliamento",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.29.03"
    ],
    "descriptionEn": "Repair and alteration of clothing"
  },
  {
    "code": "95.29.91",
    "description": "Affilatura di coltelli, servizi di duplicazione di chiavi e di incisione rapida",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "95.29.04"
    ],
    "descriptionEn": "Knife sharpening, key cutting activities and while-you-wait engraving"
  },
  {
    "code": "95.29.99",
    "description": "Riparazione e manutenzione di altri beni vari per uso personale e per la casa n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "95.29.04",
      "95.29.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Repair and maintenance of other various personal and household goods n.e.c."
  },
  {
    "code": "95.31.10",
    "description": "Riparazione e manutenzione meccanica, elettrica ed elettronica di autoveicoli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "45.20.10",
      "45.20.30"
    ],
    "candidatePercentages": [
      40
    ],
    "descriptionEn": "Mechanical, electrical and electronic repair and maintenance of motor vehicles"
  },
  {
    "code": "95.31.20",
    "description": "Riparazione e manutenzione di carrozzerie di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.20.20"
    ],
    "descriptionEn": "Repair and maintenance of bodywork of motor vehicles"
  },
  {
    "code": "95.31.30",
    "description": "Riparazione, montaggio o sostituzione di pneumatici e camere d'aria di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.20.40"
    ],
    "descriptionEn": "Repair, fitting or replacement service activities for tubes and tyres"
  },
  {
    "code": "95.31.91",
    "description": "Lavaggio di autoveicoli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.20.91"
    ],
    "descriptionEn": "Washing of motor vehicles"
  },
  {
    "code": "95.31.92",
    "description": "Riparazione e manutenzione di cellule abitative per caravan e autocaravan",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.20.99"
    ],
    "descriptionEn": "Repair and maintenance of caravan and motorhome housing cells"
  },
  {
    "code": "95.31.99",
    "description": "Altre attività di riparazione e manutenzione di autoveicoli n.c.a.",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.20.99"
    ],
    "descriptionEn": "Other repair and maintenance of motor vehicles n.e.c."
  },
  {
    "code": "95.32.00",
    "description": "Riparazione e manutenzione di motocicli",
    "status": "mapped",
    "coefficientPercent": 40,
    "category": "Food manufacturing, trade, accommodation and food services",
    "legacyCodes": [
      "45.40.30"
    ],
    "descriptionEn": "Repair and maintenance of motorcycles"
  },
  {
    "code": "95.40.00",
    "description": "Attività di servizi di intermediazione per la riparazione e la manutenzione di computer, beni per uso personale e per la casa, autoveicoli e motocicli",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for repair and maintenance of computers, personal and household goods, and motor vehicles and motorcycles"
  },
  {
    "code": "96.10.11",
    "description": "Lavaggio e pulitura di prodotti tessili forniti da lavanderie industriali per industrie, ospedali e altre strutture simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.01.10"
    ],
    "descriptionEn": "Washing and cleaning of textile products for industries and hospitals"
  },
  {
    "code": "96.10.12",
    "description": "Lavaggio e pulitura di prodotti tessili forniti da lavanderie industriali per ristorazione, alberghi e altri servizi di alloggio",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.01.10"
    ],
    "descriptionEn": "Washing and cleaning of textile products for restaurants, hotels and similar accommodation"
  },
  {
    "code": "96.10.21",
    "description": "Lavaggio e pulitura di prodotti tessili e pellicce forniti da lavanderie e tintorie tradizionali",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "96.01.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Non self-service washing and cleaning of textile and fur products for the general public"
  },
  {
    "code": "96.10.22",
    "description": "Lavaggio e pulitura di prodotti tessili e pellicce forniti da lavanderie self-service",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "96.01.20 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Self-service washing and cleaning of textile and fur products for the general public"
  },
  {
    "code": "96.21.00",
    "description": "Servizi di parrucchieri e barbieri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.02.01"
    ],
    "descriptionEn": "Hairdressing and barber activities"
  },
  {
    "code": "96.22.01",
    "description": "Servizi di manicure e pedicure",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.02.03"
    ],
    "descriptionEn": "Manicure and pedicure activities"
  },
  {
    "code": "96.22.09",
    "description": "Altri servizi di cura della bellezza e altri trattamenti di bellezza n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.02.02"
    ],
    "descriptionEn": "Other beauty care and other beauty treatment activities n.e.c."
  },
  {
    "code": "96.23.10",
    "description": "Servizi di centri termali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.04.20"
    ],
    "descriptionEn": "Thermal baths activities"
  },
  {
    "code": "96.23.91",
    "description": "Terapia del sale",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.04.10"
    ],
    "descriptionEn": "Salt room therapies"
  },
  {
    "code": "96.23.99",
    "description": "Altri servizi di centri benessere, sauna e bagno di vapore n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.04.10"
    ],
    "descriptionEn": "Other day spa, sauna and steam bath activities n.e.c."
  },
  {
    "code": "96.30.01",
    "description": "Servizi di pompe funebri",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.03.00"
    ],
    "descriptionEn": "Morticians' services"
  },
  {
    "code": "96.30.02",
    "description": "Servizi di sepoltura",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.03.00"
    ],
    "descriptionEn": "Burial services"
  },
  {
    "code": "96.30.09",
    "description": "Servizi funerari e attività connesse n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.03.00"
    ],
    "descriptionEn": "Funeral and related activities n.e.c."
  },
  {
    "code": "96.40.00",
    "description": "Attività di servizi di intermediazione per servizi alla persona",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "47.99.10",
      "61.90.99",
      "62.09.09",
      "63.12.00",
      "63.99.00",
      "82.99.99"
    ],
    "candidatePercentages": [
      40,
      67
    ],
    "descriptionEn": "Intermediation service activities for personal services"
  },
  {
    "code": "96.91.00",
    "description": "Fornitura di servizi domestici",
    "status": "needs-review",
    "reason": "Istat marks the ATECO 2025 crosswalk as partial for this code.",
    "relatedLegacyCodes": [
      "81.21.00",
      "96.01.20 P",
      "96.09.09"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Provision of domestic personal service activities"
  },
  {
    "code": "96.99.11",
    "description": "Servizi di presa in pensione e custodia per animali da compagnia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.04"
    ],
    "descriptionEn": "Pet boarding and pet sitters' services"
  },
  {
    "code": "96.99.12",
    "description": "Servizi di toelettatura per animali da compagnia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.04"
    ],
    "descriptionEn": "Pet grooming"
  },
  {
    "code": "96.99.13",
    "description": "Servizi di addestramento per animali da compagnia",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.04"
    ],
    "descriptionEn": "Training of pets"
  },
  {
    "code": "96.99.14",
    "description": "Gestione di rifugi per animali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.04"
    ],
    "descriptionEn": "Operation of shelters for animals"
  },
  {
    "code": "96.99.19",
    "description": "Servizi di cura per animali da compagnia n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.04"
    ],
    "descriptionEn": "Pet care services n.e.c."
  },
  {
    "code": "96.99.91",
    "description": "Attività di studi di tatuaggi e piercing",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.02"
    ],
    "descriptionEn": "Activities of tattooing and piercing studios"
  },
  {
    "code": "96.99.92",
    "description": "Servizi di incontro ed eventi simili",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.03"
    ],
    "descriptionEn": "Dating and similar services"
  },
  {
    "code": "96.99.93",
    "description": "Servizi di organizzazione di feste e cerimonie",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.05"
    ],
    "descriptionEn": "Organisation of weddings and other personal ceremonies or celebrations"
  },
  {
    "code": "96.99.94",
    "description": "Servizi di consulenza di immagine",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.09"
    ],
    "descriptionEn": "Image consulting services"
  },
  {
    "code": "96.99.99",
    "description": "Tutte le altre attività varie di servizi alla persona n.c.a.",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "96.09.09"
    ],
    "descriptionEn": "All other various personal service activities n.e.c."
  },
  {
    "code": "97.00.10",
    "description": "Attività di condomini come datori di lavoro per personale domestico",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "97.00.00 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of condominiums as employers of domestic personnel"
  },
  {
    "code": "97.00.90",
    "description": "Attività di famiglie e convivenze come datori di lavoro per personale domestico n.c.a.",
    "status": "needs-review",
    "reason": "Istat marks one or more legacy ATECO correspondences as partial.",
    "relatedLegacyCodes": [
      "97.00.00 P"
    ],
    "candidatePercentages": [
      67
    ],
    "descriptionEn": "Activities of households as employers of domestic personnel n.e.c."
  },
  {
    "code": "98.10.00",
    "description": "Produzione di beni indifferenziati per uso proprio da parte di famiglie e convivenze",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "98.10.00"
    ],
    "descriptionEn": "Undifferentiated goods-producing activities of private households for own use"
  },
  {
    "code": "98.20.00",
    "description": "Produzione di servizi indifferenziati per uso proprio da parte di famiglie e convivenze",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "98.20.00"
    ],
    "descriptionEn": "Undifferentiated service-producing activities of private households for own use"
  },
  {
    "code": "99.00.00",
    "description": "Attività di organizzazioni e organismi extraterritoriali",
    "status": "mapped",
    "coefficientPercent": 67,
    "category": "Other economic activities",
    "legacyCodes": [
      "99.00.00"
    ],
    "descriptionEn": "Activities of extraterritorial organisations and bodies"
  }
]
);
