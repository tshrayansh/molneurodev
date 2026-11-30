#!/usr/bin/env python3
"""
Generate data/gallery.json strictly adhering to Section 3.9 and permissions rules.
"""
import json, os

gallery_events = [
    {
        "id": "gallery-2026-11-symbiotica",
        "date": "2026-11",
        "year": "2026",
        "caption": "Cheers to a fun night at Symbiotica'26!",
        "images": [
            {
                "webp": "assets/img/gallery/2026-11-symbiotica-night-1.webp",
                "jpg": "assets/img/gallery/2026-11-symbiotica-night-1.jpg",
                "alt": "Lab members celebrating together at Symbiotica 2026"
            },
            {
                "webp": "assets/img/gallery/2026-11-symbiotica-night-2.webp",
                "jpg": "assets/img/gallery/2026-11-symbiotica-night-2.jpg",
                "alt": "Lab group at the Symbiotica evening event"
            }
        ]
    },
    {
        "id": "gallery-2026-11-diwali",
        "date": "2026-11",
        "year": "2026",
        "caption": "Our entrepreneurial debut at the Diwali mela!",
        "images": [
            {
                "webp": "assets/img/gallery/2026-11-diwali-mela.webp",
                "jpg": "assets/img/gallery/2026-11-diwali-mela.jpg",
                "alt": "Lab members at the campus Diwali mela stall"
            }
        ]
    },
    {
        "id": "gallery-2026-10-ngn-talk",
        "date": "2026-10",
        "year": "2026",
        "caption": "Vartika gives her first talk at the No Garland Neuroscience meeting at IISER Mohali and NABI",
        "images": [
            {
                "webp": "assets/img/gallery/2026-10-ngn-vartika-talk-1.webp",
                "jpg": "assets/img/gallery/2026-10-ngn-vartika-talk-1.jpg",
                "alt": "Vartika presenting her first talk at No Garland Neuroscience"
            },
            {
                "webp": "assets/img/gallery/2026-10-ngn-vartika-talk-2.webp",
                "jpg": "assets/img/gallery/2026-10-ngn-vartika-talk-2.jpg",
                "alt": "Presentation slide and discussion at No Garland Neuroscience"
            }
        ]
    },
    {
        "id": "gallery-2026-10-ian-award",
        "date": "2026-10",
        "year": "2026",
        "caption": "Enriching scientific exchange at IAN! Vartika receives the IAN Travel Grant award",
        "images": [
            {
                "webp": "assets/img/gallery/2026-10-ian-travel-grant.webp",
                "jpg": "assets/img/gallery/2026-10-ian-travel-grant.jpg",
                "alt": "Vartika receiving the Indian Academy of Neurosciences travel grant award"
            }
        ]
    },
    {
        "id": "gallery-2026-10-scis-jnu",
        "date": "2026-10",
        "year": "2026",
        "caption": "Amrutha talks about our work at SCIS, JNU, New Delhi",
        "images": [
            {
                "webp": "assets/img/gallery/2026-10-scis-jnu-amrutha-1.webp",
                "jpg": "assets/img/gallery/2026-10-scis-jnu-amrutha-1.jpg",
                "alt": "Amrutha delivering an invited lecture at SCIS, JNU, New Delhi"
            },
            {
                "webp": "assets/img/gallery/2026-10-scis-jnu-amrutha-2.webp",
                "jpg": "assets/img/gallery/2026-10-scis-jnu-amrutha-2.jpg",
                "alt": "Audience and discussion at JNU lecture"
            }
        ]
    },
    {
        "id": "gallery-2026-10-izim-6",
        "date": "2026-10",
        "year": "2026",
        "caption": "Fun memories from the 6th Indian Zebrafish Investigators Meeting (iZIM)",
        "images": [
            {
                "webp": "assets/img/gallery/2026-10-izim-6.webp",
                "jpg": "assets/img/gallery/2026-10-izim-6.jpg",
                "alt": "Lab members participating in the 6th iZIM conference at CSIR-IGIB"
            }
        ]
    },
    {
        "id": "gallery-2026-09-vartika-aws",
        "date": "2026-09",
        "year": "2026",
        "caption": "Vartika gives her first Annual Work Seminar",
        "images": [
            {
                "webp": "assets/img/gallery/2026-09-vartika-aws.webp",
                "jpg": "assets/img/gallery/2026-09-vartika-aws.jpg",
                "alt": "Vartika during her first Annual Work Seminar at IISER-TVM"
            }
        ]
    },
    {
        "id": "gallery-2026-08-onam",
        "date": "2026-08",
        "year": "2026",
        "caption": "Lab pookalam: a true test of teamwork. Happy Onam!",
        "images": [
            {
                "webp": "assets/img/gallery/2026-08-onam-pookalam.webp",
                "jpg": "assets/img/gallery/2026-08-onam-pookalam.jpg",
                "alt": "MNDL floral pookalam made by lab members for Onam celebrations"
            }
        ]
    },
    {
        "id": "gallery-2026-07-nccs-pune",
        "date": "2026-07",
        "year": "2026",
        "caption": "Amrutha at NCCS, Pune for the 6th Student Symposium",
        "images": [
            {
                "webp": "assets/img/gallery/2026-07-nccs-pune.webp",
                "jpg": "assets/img/gallery/2026-07-nccs-pune.jpg",
                "alt": "Amrutha giving a talk at the NCCS Student Symposium in Pune"
            }
        ]
    },
    {
        "id": "gallery-2026-07-graduates",
        "date": "2026-07",
        "year": "2026",
        "caption": "Second cohort of graduates from MNDL!",
        "images": [
            {
                "webp": "assets/img/gallery/2026-07-graduates-cohort-2.webp",
                "jpg": "assets/img/gallery/2026-07-graduates-cohort-2.jpg",
                "alt": "Lab group celebrating with graduating students"
            }
        ]
    },
    {
        "id": "gallery-2026-06-varkala",
        "date": "2026-06",
        "year": "2026",
        "caption": "3 years of shoaling together — Varkala edition!",
        "images": [
            {
                "webp": "assets/img/gallery/2026-06-varkala-3years.webp",
                "jpg": "assets/img/gallery/2026-06-varkala-3years.jpg",
                "alt": "Lab outing at Varkala beach celebrating 3 years of the laboratory"
            }
        ]
    },
    {
        "id": "gallery-2026-03-science-at-sabha",
        "date": "2026-03",
        "year": "2026",
        "caption": "Highlights of 'Science at the Sabha' at IMSc, featuring Amrutha's talk",
        "youtube_url": "https://youtu.be/DEKnA3Vzygw?si=luMegUhnxH94M5Hb",
        "images": []
    },
    {
        "id": "gallery-2026-trek",
        "date": "2026",
        "year": "2026",
        "caption": "Microscopes down, backpacks on! Lab goes to Seethathertham Trek",
        "images": [
            {
                "webp": "assets/img/gallery/2026-trek-seethathertham-1.webp",
                "jpg": "assets/img/gallery/2026-trek-seethathertham-1.jpg",
                "alt": "Lab members hiking on the Seethathertham mountain trek"
            },
            {
                "webp": "assets/img/gallery/2026-trek-seethathertham-2.webp",
                "jpg": "assets/img/gallery/2026-trek-seethathertham-2.jpg",
                "alt": "Panoramic summit view with lab members"
            }
        ]
    },
    {
        "id": "gallery-2026-ishya",
        "date": "2026",
        "year": "2026",
        "caption": "Dancing Danios: swapping experiments for choreography at ISHYA",
        "images": [
            {
                "webp": "assets/img/gallery/2026-ishya-dancing-danios.webp",
                "jpg": "assets/img/gallery/2026-ishya-dancing-danios.jpg",
                "alt": "Lab members performing choreography at the ISHYA cultural event"
            }
        ]
    },
    {
        "id": "gallery-2026-02-fs-biology",
        "date": "2026-02",
        "year": "2026",
        "caption": "MNDL at the Frontier Symposium in Biology, IISER Thiruvananthapuram",
        "images": [
            {
                "webp": "assets/img/gallery/2026-02-fs-biology.webp",
                "jpg": "assets/img/gallery/2026-02-fs-biology.jpg",
                "alt": "MNDL group at the Frontier Symposium in Biology at IISER-TVM"
            }
        ]
    },
    {
        "id": "gallery-2026-02-women-in-science",
        "date": "2026-02",
        "year": "2026",
        "caption": "Amrutha at Mahatma Gandhi University, Kottayam, for International Women in Science Day",
        "images": [
            {
                "webp": "assets/img/gallery/2026-02-women-in-science.webp",
                "jpg": "assets/img/gallery/2026-02-women-in-science.jpg",
                "alt": "Amrutha speaking at Women in Science Day at MG University"
            }
        ]
    },
    {
        "id": "gallery-2025-12-greeshma-aws",
        "date": "2025-12",
        "year": "2025",
        "caption": "Greeshma gives her first Annual Work Seminar",
        "images": [
            {
                "webp": "assets/img/gallery/2025-12-greeshma-aws.webp",
                "jpg": "assets/img/gallery/2025-12-greeshma-aws.jpg",
                "alt": "Greeshma presenting her first Annual Work Seminar"
            }
        ]
    },
    {
        "id": "gallery-2025-10-ian",
        "date": "2025-10",
        "year": "2025",
        "caption": "The lab at IAN! We present posters and Greeshma gives a talk",
        "images": [
            {
                "webp": "assets/img/gallery/2025-10-ian-conference.webp",
                "jpg": "assets/img/gallery/2025-10-ian-conference.jpg",
                "alt": "MNDL team at the Indian Academy of Neurosciences conference"
            }
        ]
    },
    {
        "id": "gallery-2025-10-symbiotica",
        "date": "2025-10",
        "year": "2025",
        "caption": "We get up to some shenanigans at Symbiotica'25",
        "images": [
            {
                "webp": "assets/img/gallery/2025-10-symbiotica-25.webp",
                "jpg": "assets/img/gallery/2025-10-symbiotica-25.jpg",
                "alt": "Lab members having fun at Symbiotica 2025"
            }
        ]
    },
    {
        "id": "gallery-2025-08-onam",
        "date": "2025-08",
        "year": "2025",
        "caption": "Onam Ashamsakal from MNDL!",
        "images": [
            {
                "webp": "assets/img/gallery/2025-08-onam-2025.webp",
                "jpg": "assets/img/gallery/2025-08-onam-2025.jpg",
                "alt": "Lab celebration of Onam festival in traditional Kerala attire"
            }
        ]
    },
    {
        "id": "gallery-2025-08-rhetor",
        "date": "2025-08",
        "year": "2025",
        "caption": "Arshia and Shrayansh present a poster on their summer work at Rhetor",
        "images": [
            {
                "webp": "assets/img/gallery/2025-08-rhetor-poster.webp",
                "jpg": "assets/img/gallery/2025-08-rhetor-poster.jpg",
                "alt": "Summer interns Arshia and Shrayansh presenting their research poster at Rhetor"
            }
        ]
    },
    {
        "id": "gallery-2025-07-graduates",
        "date": "2025-07",
        "year": "2025",
        "caption": "The first graduates of the lab bid us goodbye",
        "images": [
            {
                "webp": "assets/img/gallery/2025-07-first-graduates.webp",
                "jpg": "assets/img/gallery/2025-07-first-graduates.jpg",
                "alt": "Farewell gathering for the first batch of graduating students"
            }
        ]
    },
    {
        "id": "gallery-2025-05-turns-2",
        "date": "2025-05",
        "year": "2025",
        "caption": "Our lab turns 2!",
        "images": [
            {
                "webp": "assets/img/gallery/2025-05-lab-turns-2.webp",
                "jpg": "assets/img/gallery/2025-05-lab-turns-2.jpg",
                "alt": "Lab 2nd anniversary celebration cake and team photo"
            }
        ]
    },
    {
        "id": "gallery-2025-02-fs-biology",
        "date": "2025-02",
        "year": "2025",
        "caption": "Our second time at the FS Biology symposium",
        "images": [
            {
                "webp": "assets/img/gallery/2025-02-fs-biology.webp",
                "jpg": "assets/img/gallery/2025-02-fs-biology.jpg",
                "alt": "MNDL members at Frontier Symposium in Biology 2025"
            }
        ]
    },
    {
        "id": "gallery-2024-12-ncurb",
        "date": "2024-12",
        "year": "2024",
        "caption": "We attend NCURB and present our posters! (Samyukta wins Best Poster)",
        "images": [
            {
                "webp": "assets/img/gallery/2024-12-ncurb-posters.webp",
                "jpg": "assets/img/gallery/2024-12-ncurb-posters.jpg",
                "alt": "Pushpinder and Samyukta presenting posters at NCURB in IISER Tirupati"
            }
        ]
    },
    {
        "id": "gallery-2024-12-ngn",
        "date": "2024-12",
        "year": "2024",
        "caption": "We had a blast at NGN — co-organising, presenting, and performing",
        "images": [
            {
                "webp": "assets/img/gallery/2024-12-ngn-performance.webp",
                "jpg": "assets/img/gallery/2024-12-ngn-performance.jpg",
                "alt": "MNDL lab members performing during No Garland Neuroscience 2024"
            }
        ]
    },
    {
        "id": "gallery-2024-11-symbiotica",
        "date": "2024-11",
        "year": "2024",
        "caption": "A fun evening at Symbiotica'24",
        "images": [
            {
                "webp": "assets/img/gallery/2024-11-symbiotica-24.webp",
                "jpg": "assets/img/gallery/2024-11-symbiotica-24.jpg",
                "alt": "Lab members at Symbiotica 2024 celebration"
            }
        ]
    },
    {
        "id": "gallery-2024-11-izim",
        "date": "2024-11",
        "year": "2024",
        "caption": "We attend the 5th Indian Zebrafish Investigators Meeting (iZIM)",
        "images": [
            {
                "webp": "assets/img/gallery/2024-11-izim-5.webp",
                "jpg": "assets/img/gallery/2024-11-izim-5.jpg",
                "alt": "MNDL researchers attending the 5th iZIM conference at ILS Bhubaneswar"
            }
        ]
    },
    {
        "id": "gallery-2024-10-asian-epigenomics",
        "date": "2024-10",
        "year": "2024",
        "caption": "Amrutha co-organises the 17th Asian Epigenomics Meeting",
        "images": [
            {
                "webp": "assets/img/gallery/2024-10-asian-epigenomics.webp",
                "jpg": "assets/img/gallery/2024-10-asian-epigenomics.jpg",
                "alt": "Amrutha at the 17th Asian Epigenomics Meeting at JNCASR Bengaluru"
            }
        ]
    },
    {
        "id": "gallery-2024-08-mndl-turns-one",
        "date": "2024-08",
        "year": "2024",
        "caption": "MNDL turns one! (And we celebrate it in style)",
        "images": [
            {
                "webp": "assets/img/gallery/2024-08-mndl-turns-one.webp",
                "jpg": "assets/img/gallery/2024-08-mndl-turns-one.jpg",
                "alt": "MNDL first anniversary party with cake and lab members"
            }
        ]
    },
    {
        "id": "gallery-2024-05-ponmudi",
        "date": "2024-05",
        "year": "2024",
        "caption": "Lab goes to Ponmudi with the summer interns",
        "images": [
            {
                "webp": "assets/img/gallery/2024-05-ponmudi-trip.webp",
                "jpg": "assets/img/gallery/2024-05-ponmudi-trip.jpg",
                "alt": "Lab members and summer interns enjoying a day trip to Ponmudi hills"
            }
        ]
    },
    {
        "id": "gallery-2024-03-microinjection",
        "date": "2024-03",
        "year": "2024",
        "caption": "Our first microinjection!",
        "images": [
            {
                "webp": "assets/img/gallery/2024-03-first-microinjection.webp",
                "jpg": "assets/img/gallery/2024-03-first-microinjection.jpg",
                "alt": "Milestone: First zebrafish embryo microinjection in the laboratory"
            }
        ]
    },
    {
        "id": "gallery-2024-02-insdb",
        "date": "2024-02",
        "year": "2024",
        "caption": "Amrutha and Greeshma at InSDB24",
        "images": [
            {
                "webp": "assets/img/gallery/2024-02-insdb24.webp",
                "jpg": "assets/img/gallery/2024-02-insdb24.jpg",
                "alt": "Amrutha and Greeshma attending the Indian Society of Developmental Biologists meeting"
            }
        ]
    },
    {
        "id": "gallery-2024-02-fs-biology",
        "date": "2024-02",
        "year": "2024",
        "caption": "Our lab at FS Biology 2024. Greeshma gives her first poster presentation!",
        "images": [
            {
                "webp": "assets/img/gallery/2024-02-fs-biology-greeshma.webp",
                "jpg": "assets/img/gallery/2024-02-fs-biology-greeshma.jpg",
                "alt": "Greeshma presenting her first research poster at FS Biology 2024"
            }
        ]
    },
    {
        "id": "gallery-2024-01-housing-system",
        "date": "2024-01",
        "year": "2024",
        "caption": "The zebrafish housing system is set up!",
        "images": [
            {
                "webp": "assets/img/gallery/2024-01-zebrafish-housing.webp",
                "jpg": "assets/img/gallery/2024-01-zebrafish-housing.jpg",
                "alt": "Brand new zebrafish aquatic housing system installed in the laboratory"
            }
        ]
    },
    {
        "id": "gallery-2023-11-diwali",
        "date": "2023-11",
        "year": "2023",
        "caption": "Diwali is a good time for a lab picture",
        "images": [
            {
                "webp": "assets/img/gallery/2023-11-diwali-lab.webp",
                "jpg": "assets/img/gallery/2023-11-diwali-lab.jpg",
                "alt": "The founding lab members gathered in traditional dress for Diwali 2023"
            }
        ]
    },
    {
        "id": "gallery-2023-09-fish-lab",
        "date": "2023-09",
        "year": "2023",
        "caption": "Our fish lab getting ready",
        "images": [
            {
                "webp": "assets/img/gallery/2023-09-fish-lab-ready.webp",
                "jpg": "assets/img/gallery/2023-09-fish-lab-ready.jpg",
                "alt": "Preparing plumbing and bench spaces for the zebrafish laboratory"
            }
        ]
    },
    {
        "id": "gallery-2023-07-lab-space",
        "date": "2023-07",
        "year": "2023",
        "caption": "We get lab space! Room B108, School of Biology",
        "images": [
            {
                "webp": "assets/img/gallery/2023-07-we-get-lab-space.webp",
                "jpg": "assets/img/gallery/2023-07-we-get-lab-space.jpg",
                "alt": "The empty lab space in Room B108 upon handover in July 2023"
            }
        ]
    }
]

os.makedirs('data', exist_ok=True)
with open('data/gallery.json', 'w', encoding='utf-8') as f:
    json.dump(gallery_events, f, indent=2, ensure_ascii=False)
print(f"Saved data/gallery.json with {len(gallery_events)} gallery events!")
