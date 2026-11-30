#!/usr/bin/env python3
"""
Generate data/publications.json adhering strictly to Section 3.7 rules.
- 18 verified publications (15 peer-reviewed articles, 2 reviews, 1 book chapter)
- Highlights, DOIs without trailing punctuation, Google Scholar fallbacks
- Highlight PI name, joint first (*) and joint corresponding (#) marks
"""
import json, os, urllib.parse

SCHOLAR_PROFILE = "https://scholar.google.com/citations?hl=en&user=fxPimXIAAAAJ"

def make_scholar_search(title):
    return f"https://scholar.google.com/scholar?q={urllib.parse.quote(title)}"

publications = [
    {
        "id": "srivastava-2024-anxiety",
        "type": "article",
        "year": 2024,
        "title": "Anxiety in aquatics: Leveraging machine learning models to predict adult zebrafish behavior.",
        "authors": ["Srivastava V", "Muralidharan A", "Swaminathan A#", "Poulose A#"],
        "journal": "Neuroscience",
        "volume_issue_pages": "2024",
        "doi": "https://doi.org/10.1016/j.neuroscience.2024.12.013",
        "scholar_url": make_scholar_search("Anxiety in aquatics: Leveraging machine learning models to predict adult zebrafish behavior"),
        "highlights": [
            {"label": "IBRO Feature", "url": "https://ibro.org/ai-machine-learning-zebrafish-anxiety-behavior-study/"},
            {"label": "Research Matters", "url": "https://researchmatters.in/news/fishy-feelings-how-ai-helping-us-understand-anxiety-fish"}
        ],
        "pre_lab": False,
        "status_note": None
    },
    {
        "id": "muralidharan-2024-deep-learning",
        "type": "article",
        "year": 2024,
        "title": "Deep learning dives: Predicting anxiety in zebrafish through novel tank assay analysis.",
        "authors": ["Muralidharan A", "Swaminathan A", "Poulose A"],
        "journal": "Physiology & Behavior",
        "volume_issue_pages": "2024",
        "doi": "https://doi.org/10.1016/j.physbeh.2024.114696",
        "scholar_url": make_scholar_search("Deep learning dives: Predicting anxiety in zebrafish through novel tank assay analysis"),
        "highlights": [],
        "pre_lab": False,
        "status_note": None
    },
    {
        "id": "swaminathan-2023-stress-resilience",
        "type": "article",
        "year": 2023,
        "title": "Stress resilience is established during development and is regulated by complement factors.",
        "authors": ["Swaminathan A#", "Gliksberg M", "Anbalagan S", "Wigoda N", "Levkowitz G#"],
        "journal": "Cell Rep",
        "volume_issue_pages": "42(1):111973",
        "doi": None,
        "scholar_url": make_scholar_search("Stress resilience is established during development and is regulated by complement factors"),
        "highlights": [
            {"label": "Highlight", "url": "https://lnkd.in/dp6sJUGC"}
        ],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "peles-2023-glucocorticoid",
        "type": "article",
        "year": 2023,
        "title": "Glucocorticoid-sensitive period of corticotroph development: implications for mechanisms of early life stress.",
        "authors": ["Peles G*", "Swaminathan A*#", "Levkowitz G#"],
        "journal": "J Neuroendocrinol",
        "volume_issue_pages": "2023",
        "doi": "https://doi.org/10.1111/jne.13229",
        "scholar_url": make_scholar_search("Glucocorticoid-sensitive period of corticotroph development: implications for mechanisms of early life stress"),
        "highlights": [],
        "pre_lab": True,
        "status_note": "Listed as In press on the former site"
    },
    {
        "id": "ochiai-2020-chromatin",
        "type": "article",
        "year": 2020,
        "title": "Chromatin Protein PC4 Orchestrates B Cell Differentiation by Collaborating with IKAROS and IRF4.",
        "authors": ["Ochiai K#", "Yamaoka M", "Swaminathan A", "Shima H", "Hiura H", "Matsumoto M", "Kurotaki D", "Nakabayashi J", "Funayama R", "Nakayama K", "Arima T", "Ikawa T", "Tamura T", "Sciammas R", "Bouvet P", "Kundu TK#", "Igarashi K#"],
        "journal": "Cell Rep",
        "volume_issue_pages": "33(12):108517",
        "doi": None,
        "scholar_url": make_scholar_search("Chromatin Protein PC4 Orchestrates B Cell Differentiation by Collaborating with IKAROS and IRF4"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "biran-2020-ptsd",
        "type": "article",
        "year": 2020,
        "title": "Splice-specific deficiency of the PTSD-associated gene PAC1 leads to a paradoxical age-dependent stress behaviour.",
        "authors": ["Biran J#", "Gliksberg M", "Shirat I", "Swaminathan A", "Levitas-Djerbi T", "Appelbaum L", "Levkowitz G#"],
        "journal": "Sci Rep",
        "volume_issue_pages": "10:9559",
        "doi": None,
        "scholar_url": make_scholar_search("Splice-specific deficiency of the PTSD-associated gene PAC1 leads to a paradoxical age-dependent stress behaviour"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "swaminathan-2019-luteolin",
        "type": "article",
        "year": 2019,
        "title": "The Dietary Flavonoid, Luteolin, Negatively Affects Neuronal Differentiation.",
        "authors": ["Swaminathan A*", "Basu M*", "Bekri A", "Drapeau P", "Kundu TK"],
        "journal": "Front Mol Neurosci",
        "volume_issue_pages": "12:41",
        "doi": None,
        "scholar_url": make_scholar_search("The Dietary Flavonoid, Luteolin, Negatively Affects Neuronal Differentiation"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "dhanasekaran-2019-aurora-a",
        "type": "article",
        "year": 2019,
        "title": "Unravelling the role of Aurora A beyond centrosomes and spindle assembly: Implications in muscle differentiation.",
        "authors": ["Dhanasekaran K", "Bose A", "Rao V", "Boopathi R", "Shankar S", "Rao V", "Swaminathan A", "Vasudevan M", "Taneja R", "Kundu TK"],
        "journal": "FASEB J",
        "volume_issue_pages": "33(1):219-230",
        "doi": None,
        "scholar_url": make_scholar_search("Unravelling the role of Aurora A beyond centrosomes and spindle assembly: Implications in muscle differentiation"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "samarut-2018-gaba",
        "type": "article",
        "year": 2018,
        "title": "Gamma-aminobutyric acid receptor alpha 1 subunit loss of function causes genetic generalized epilepsy by impairing inhibitory network neurodevelopment.",
        "authors": ["Samarut É", "Swaminathan A", "Riché R", "Liao M", "Hassan-Abdi R", "Renault S", "Allard M", "Dufour L", "Cossette P", "Soussi-Yanicostas N", "Drapeau P"],
        "journal": "Epilepsia",
        "volume_issue_pages": "59(11):2061-2074",
        "doi": None,
        "scholar_url": make_scholar_search("Gamma-aminobutyric acid receptor alpha 1 subunit loss of function causes genetic generalized epilepsy by impairing inhibitory network neurodevelopment"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "swaminathan-2018-depdc5",
        "type": "article",
        "year": 2018,
        "title": "Non-canonical mTOR-independent role of DEPDC5 in regulating GABAergic network development.",
        "authors": ["Swaminathan A", "Hassan-Abdi R", "Renault S", "Siekierska A", "Riché R", "Liao M", "de Witte PAM", "Yanicostas C", "Soussi-Yanicostas N", "Drapeau P#", "Samarut É#"],
        "journal": "Curr Biol",
        "volume_issue_pages": "28(12):1924-1937",
        "doi": None,
        "scholar_url": make_scholar_search("Non-canonical mTOR-independent role of DEPDC5 in regulating GABAergic network development"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "swaminathan-2018-c9orf72",
        "type": "article",
        "year": 2018,
        "title": "Expression of C9orf72-related dipeptides impairs motor function in a vertebrate model.",
        "authors": ["Swaminathan A", "Bouffard M", "Liao M", "Ryan S", "Bennion-Callister J", "Pickering-Brown SM", "Armstrong GA", "Drapeau P"],
        "journal": "Hum Mol Genet",
        "volume_issue_pages": "27(10):1754-1762",
        "doi": None,
        "scholar_url": make_scholar_search("Expression of C9orf72-related dipeptides impairs motor function in a vertebrate model"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "swaminathan-2016-pc4-memory",
        "type": "article",
        "year": 2016,
        "title": "Transcriptional coactivator and chromatin protein PC4 is involved in hippocampal neurogenesis and spatial memory extinction.",
        "authors": ["Swaminathan A", "Delage H", "Chatterjee S", "Belgarbi-Dutron L", "Cassel R", "Martinez N", "Cosquer B", "Kumari S", "Mongelard F", "Lannes B", "Cassel JC", "Boutillier AL#", "Bouvet P#", "Kundu TK#"],
        "journal": "J Biol Chem",
        "volume_issue_pages": "291(39):20303-14",
        "doi": None,
        "scholar_url": make_scholar_search("Transcriptional coactivator and chromatin protein PC4 is involved in hippocampal neurogenesis and spatial memory extinction"),
        "highlights": [
            {"label": "The Telegraph", "url": "https://www.telegraphindia.com/science-tech/the-lightness-of-forgetting/cid/1377136"}
        ],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "dhanasekaran-2016-pc4-aurora",
        "type": "article",
        "year": 2016,
        "title": "Multifunctional human transcriptional coactivator protein PC4 is a substrate of Aurora kinases and activates the Aurora enzymes.",
        "authors": ["Dhanasekaran K", "Kumari S", "Boopathi R", "Shima H", "Swaminathan A", "Bachu M", "Ranga U", "Igarashi K", "Kundu TK"],
        "journal": "FEBS J",
        "volume_issue_pages": "283(6):968-985",
        "doi": None,
        "scholar_url": make_scholar_search("Multifunctional human transcriptional coactivator protein PC4 is a substrate of Aurora kinases and activates the Aurora enzymes"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "selvi-2015-p300",
        "type": "article",
        "year": 2015,
        "title": "Inhibition of p300 lysine acetyltransferase activity by luteolin reduces tumor growth in head and neck squamous cell carcinoma (HNSCC) xenograft mouse model.",
        "authors": ["Selvi RB", "Swaminathan A", "Chatterjee S", "Shanmugam MK", "Li F", "Ramakrishnan GB", "Siveen KS", "Chinnathambi A", "Emam ZM", "Alharbi SA", "Basha J", "Bhat A", "Vasudevan M", "Dharmarajan A", "Sethi G", "Kundu TK"],
        "journal": "Oncotarget",
        "volume_issue_pages": "6(41):43806",
        "doi": None,
        "scholar_url": make_scholar_search("Inhibition of p300 lysine acetyltransferase activity by luteolin reduces tumor growth in head and neck squamous cell carcinoma xenograft mouse model"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "selvi-2015-carm1",
        "type": "article",
        "year": 2015,
        "title": "CARM1 regulates astroglial lineage through transcriptional regulation of Nanog and posttranscriptional regulation by miR92a.",
        "authors": ["Selvi BR*", "Swaminathan A*", "Maheshwari U", "Nagabhushana A", "Mishra RK", "Kundu TK"],
        "journal": "Mol Biol Cell",
        "volume_issue_pages": "26(2):316-26",
        "doi": None,
        "scholar_url": make_scholar_search("CARM1 regulates astroglial lineage through transcriptional regulation of Nanog and posttranscriptional regulation by miR92a"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "swaminathan-2014-neurogenesis",
        "type": "review",
        "year": 2014,
        "title": "Modulation of neurogenesis by targeting epigenetic enzymes using small molecules: an overview.",
        "authors": ["Swaminathan A", "Kumar M", "Halder Sinha S", "Schneider-Anthony A", "Boutillier AL", "Kundu TK"],
        "journal": "ACS Chem Neurosci",
        "volume_issue_pages": "5(12):1164-77",
        "doi": None,
        "scholar_url": make_scholar_search("Modulation of neurogenesis by targeting epigenetic enzymes using small molecules: an overview"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "schneider-2013-hats",
        "type": "review",
        "year": 2013,
        "title": "Acetyltransferases (HATs) as targets for neurological therapeutics.",
        "authors": ["Schneider A", "Chatterjee S", "Bousiges O", "Selvi BR", "Swaminathan A", "Cassel R", "Blanc F", "Kundu TK", "Boutillier AL"],
        "journal": "Neurotherapeutics",
        "volume_issue_pages": "10(4):568",
        "doi": None,
        "scholar_url": make_scholar_search("Acetyltransferases (HATs) as targets for neurological therapeutics"),
        "highlights": [],
        "pre_lab": True,
        "status_note": None
    },
    {
        "id": "kumari-2012-chromatin",
        "type": "chapter",
        "year": 2012,
        "title": "Chromatin Organization, Epigenetics and Differentiation: An evolutionary perspective.",
        "authors": ["Kumari S", "Swaminathan A", "Chatterjee S", "Senapati P", "Boopathi R", "Kundu TK"],
        "journal": "Subcell Biochem",
        "volume_issue_pages": "61:3-35",
        "doi": None,
        "scholar_url": make_scholar_search("Chromatin Organization, Epigenetics and Differentiation: An evolutionary perspective"),
        "highlights": [],
        "pre_lab": True,
        "status_note": "Book: Epigenetics: development and disease"
    }
]

os.makedirs('data', exist_ok=True)
with open('data/publications.json', 'w', encoding='utf-8') as f:
    json.dump(publications, f, indent=2, ensure_ascii=False)
print(f"Saved data/publications.json with {len(publications)} publications!")
