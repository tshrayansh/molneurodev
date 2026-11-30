#!/usr/bin/env python3
"""
Generate data/news.json strictly adhering to Section 3.8.
"""
import json, os

news_items = [
    {
        "id": "news-2026-10-ngn-vartika",
        "date": "2026-10",
        "year": "2026",
        "category": "Talk",
        "text": "Vartika presents her work at the No Garland Neuroscience conference at IISER Mohali and NABI (her first talk).",
        "links": []
    },
    {
        "id": "news-2026-10-ian-travel-grant",
        "date": "2026-10",
        "year": "2026",
        "category": "Conference",
        "text": "The lab attends and presents at the Annual Meeting of the Indian Academy of Neurosciences (IAN) at NBRC, Manesar. Vartika receives the IAN travel grant award.",
        "links": []
    },
    {
        "id": "news-2026-10-scis-jnu",
        "date": "2026-10",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha speaks about our work at the School of Computational and Integrative Sciences (SCIS), Jawaharlal Nehru University (JNU), New Delhi.",
        "links": []
    },
    {
        "id": "news-2026-10-izim-6",
        "date": "2026-10",
        "year": "2026",
        "category": "Conference",
        "text": "The lab attends and presents at the 6th Indian Zebrafish Investigators Meeting (iZIM) at CSIR-IGIB, New Delhi.",
        "links": []
    },
    {
        "id": "news-2026-09-ictn-cusat",
        "date": "2026-09",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha gives a talk, and Yuvaraj and Dhiviya present posters, at the International Conference on Translational Neuroscience (ICTN) at CUSAT, Kochi.",
        "links": []
    },
    {
        "id": "news-2026-07-nccs-pune",
        "date": "2026-07",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha gives a talk at the 6th NCCS Student Symposium (Pune).",
        "links": []
    },
    {
        "id": "news-2026-07-graduates",
        "date": "2026-07",
        "year": "2026",
        "category": "Graduation",
        "text": "Anagha P, Niranjan, Samyukta, Yuktha and Soujatya graduate. Anagha wins Best Undergraduate Researcher; Niranjan receives the Silver Medal in Biology.",
        "links": []
    },
    {
        "id": "news-2026-projects",
        "date": "2026",
        "year": "2026",
        "category": "Milestone",
        "text": "Suvetha, Shakti and Gopika complete their minor projects with us.",
        "links": []
    },
    {
        "id": "news-2026-04-biogroup",
        "date": "2026-04",
        "year": "2026",
        "category": "Meeting",
        "text": "Amrutha attends the 8th BioGroup India Meeting at BITS Pilani.",
        "links": []
    },
    {
        "id": "news-2026-03-science-at-sabha",
        "date": "2026-03",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha gives a talk for Science at the Sabha, organized by the Institute of Mathematical Sciences (IMSc Chennai).",
        "links": [
            {"label": "Watch Talk on YouTube", "url": "https://youtu.be/DEKnA3Vzygw?si=luMegUhnxH94M5Hb"}
        ]
    },
    {
        "id": "news-2026-02-fs-biology",
        "date": "2026-02",
        "year": "2026",
        "category": "Conference",
        "text": "The lab attends and presents at the Frontier Symposium in Biology at IISER Thiruvananthapuram.",
        "links": []
    },
    {
        "id": "news-2026-02-women-in-science",
        "date": "2026-02",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha gives a talk for International Women in Science Day at Mahatma Gandhi University, Kottayam.",
        "links": []
    },
    {
        "id": "news-2026-01-ataxia-workshop",
        "date": "2026-01",
        "year": "2026",
        "category": "Talk",
        "text": "Amrutha speaks at the Ataxia Telangiectasia Workshop at IACS - Saha Institute of Nuclear Physics.",
        "links": []
    },
    {
        "id": "news-2026-01-joinings",
        "date": "2026-01",
        "year": "2026",
        "category": "Joining",
        "text": "Pushpinder rejoins as a PhD student and Subhashree joins the lab.",
        "links": []
    },
    {
        "id": "news-2025-12-embo-course",
        "date": "2025-12",
        "year": "2025",
        "category": "Conference",
        "text": "Vartika and Dhiviya attend the EMBO Neuroethology Lecture Course; Vartika receives a travel grant for the same.",
        "links": []
    },
    {
        "id": "news-2025-12-natasha-pearl",
        "date": "2025-12",
        "year": "2025",
        "category": "Joining",
        "text": "Natasha and Pearl join the lab.",
        "links": []
    },
    {
        "id": "news-2025-10-asian-chromatin",
        "date": "2025-10",
        "year": "2025",
        "category": "Conference",
        "text": "Amrutha and Greeshma present at the 9th Asian Chromatin Meeting at IISER Pune.",
        "links": []
    },
    {
        "id": "news-2025-09-athira-joins",
        "date": "2025-09",
        "year": "2025",
        "category": "Joining",
        "text": "Dr Athira joins the lab as a DBT BioCARe Fellow.",
        "links": []
    },
    {
        "id": "news-2025-07-yuvaraj-mrinaliny-arundhathi",
        "date": "2025-07",
        "year": "2025",
        "category": "Joining",
        "text": "Yuvaraj joins as a PhD student; Mrinaliny and Arundhathi join the lab.",
        "links": []
    },
    {
        "id": "news-2025-07-graduates-2025",
        "date": "2025-07",
        "year": "2025",
        "category": "Graduation",
        "text": "We bid farewell to Anagha M, Aleena and Pushpinder as they graduate. Anagha M is awarded the Best Undergraduate Researcher in Biology.",
        "links": []
    },
    {
        "id": "news-2025-projects",
        "date": "2025",
        "year": "2025",
        "category": "Milestone",
        "text": "Anagha P, Sudeshna and Shahnaz complete their minor projects with us.",
        "links": []
    },
    {
        "id": "news-2025-02-fs-biology",
        "date": "2025-02",
        "year": "2025",
        "category": "Conference",
        "text": "The lab attends and presents at the Frontier Symposium in Biology at IISER Thiruvananthapuram.",
        "links": []
    },
    {
        "id": "news-2025-01-joinings",
        "date": "2025-01",
        "year": "2025",
        "category": "Joining",
        "text": "Dhiviya, Yuktha, Arshia and Shrayansh join the lab.",
        "links": []
    },
    {
        "id": "news-2024-12-ncurb",
        "date": "2024-12",
        "year": "2024",
        "category": "Award",
        "text": "Pushpinder and Samyukta present posters at the National Conference for Undergraduate Research in Biosciences (NCURB) at IISER Tirupati. Samyukta wins Best Poster Presentation!",
        "links": []
    },
    {
        "id": "news-2024-12-ngn-organising",
        "date": "2024-12",
        "year": "2024",
        "category": "Organising",
        "text": "The lab co-organises the 4th edition of No Garland Neuroscience at IISER Thiruvananthapuram.",
        "links": [
            {"label": "NGN 2024 Site", "url": "https://ngn2024.wixsite.com/iisertvm"}
        ]
    },
    {
        "id": "news-2024-11-ian-nimhans",
        "date": "2024-11",
        "year": "2024",
        "category": "Talk",
        "text": "Amrutha presents our work at the Annual Meeting of the Indian Academy of Neurosciences (IAN) at NIMHANS, Bengaluru.",
        "links": []
    },
    {
        "id": "news-2024-11-izim-5",
        "date": "2024-11",
        "year": "2024",
        "category": "Conference",
        "text": "The lab attends and presents at the 5th Indian Zebrafish Investigators Meeting (iZIM) at ILS, Bhubaneswar.",
        "links": []
    },
    {
        "id": "news-2024-10-asian-epigenomics",
        "date": "2024-10",
        "year": "2024",
        "category": "Organising",
        "text": "Amrutha co-organises the 17th Asian Epigenomics Meeting at JNCASR, Bengaluru.",
        "links": [
            {"label": "17th AEM Site", "url": "https://sites.google.com/view/17th-aem"}
        ]
    },
    {
        "id": "news-2024-10-igarashi-visit",
        "date": "2024-10",
        "year": "2024",
        "category": "Visit",
        "text": "Prof. Kazuhiko Igarashi visits the lab.",
        "links": []
    },
    {
        "id": "news-2024-08-joinings",
        "date": "2024-08",
        "year": "2024",
        "category": "Joining",
        "text": "Aleena, Pushpinder, Soujatya, Niranjan, Anagha P, Suvetha and Sidharth join the lab.",
        "links": []
    },
    {
        "id": "news-2024-summer-interns",
        "date": "2024-05",
        "year": "2024",
        "category": "Joining",
        "text": "We welcome our first cohort of summer interns!",
        "links": []
    },
    {
        "id": "news-2024-projects",
        "date": "2024",
        "year": "2024",
        "category": "Milestone",
        "text": "Akshara, Anagha M and Kannanunni finish their minor projects with us.",
        "links": []
    },
    {
        "id": "news-2024-02-insdb",
        "date": "2024-02",
        "year": "2024",
        "category": "Meeting",
        "text": "Amrutha and Greeshma present at the Indian Society of Developmental Biologists (InSDB) meeting at InStem, Bangalore.",
        "links": []
    },
    {
        "id": "news-ibro-award",
        "date": "Undated",
        "year": "Award",
        "category": "Award",
        "text": "Amrutha receives the International Brain Research Organization (IBRO) Rising Star Award.",
        "links": []
    },
    {
        "id": "news-2023-11-asian-forum",
        "date": "2023-11",
        "year": "2023",
        "category": "Talk",
        "text": "Amrutha presents our work at the Asian Forum for Chromatin and Chromosome Biology conference at JNCASR, Bangalore.",
        "links": []
    },
    {
        "id": "news-2023-08-first-joinings",
        "date": "2023-08",
        "year": "2023",
        "category": "Joining",
        "text": "Greeshma, Anagha, Vartika and Samyukta join the lab.",
        "links": []
    },
    {
        "id": "news-2023-06-founding",
        "date": "2023-06",
        "year": "2023",
        "category": "Milestone",
        "text": "The Molecular Neurodevelopment Lab officially opens in the School of Biology, IISER Thiruvananthapuram!",
        "links": []
    }
]

os.makedirs('data', exist_ok=True)
with open('data/news.json', 'w', encoding='utf-8') as f:
    json.dump(news_items, f, indent=2, ensure_ascii=False)
print(f"Saved data/news.json with {len(news_items)} news items!")
