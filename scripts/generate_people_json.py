#!/usr/bin/env python3
"""
Generate data/people.json using verbatim text extracted from the live site.
"""
import json, os

people_data = {
    "pi": {
        "id": "amrutha-swaminathan",
        "name": "Amrutha Swaminathan",
        "title": "Principal Investigator",
        "affiliation": "School of Biology, IISER Thiruvananthapuram",
        "email": "amrutha.swaminathan@iisertvm.ac.in",
        "phone": "+91-471-2778348",
        "photo": "assets/img/team/amrutha-swaminathan.webp",
        "photo_fallback": "assets/img/team/amrutha-swaminathan.jpg",
        "short_bio": "Molecular biologist interested in understanding the mechanisms driving behaviour and disease.",
        "full_bio": "I am a molecular biologist interested in understanding the mechanisms driving behaviour and disease. I schooled in Chennai, went to college in Mumbai, and did my Masters from Madurai Kamaraj University. My summers were spent in labs in research institutions like CDFD and IISc, where I did my first actual experiments. I joined JNCASR, Bangalore for my graduate studies as a CSIR-JRF. During my PhD, I worked on understanding the role of chromatin factors in neuronal differentiation and development. During this time, I collaborated with and worked in labs in France and Japan, funded by the Charpak Fellowship (now Raman-Charpak fellowship) and the Rhone-Alpes regional exchange fellowship. After my PhD, I worked as an FRQS post-doctoral fellow in CRCHUM, Montreal, trying to understand the mechanisms driving diseases like epilepsy and amyotrophic lateral sclerosis using zebrafish models of these diseases. In my second post-doc at the Weizmann Institute of Science, I developed behavioural tools to identify resilient individuals from a population of zebrafish, followed by understanding the molecular factors controlling the behavioural differences. When I am not in lab, I like to read, listen to classical music, spend time with family outdoors, hike, and cook.",
        "career_timeline": [
            {"period": "Schooling & College", "details": "Schooled in Chennai; undergraduate college in Mumbai."},
            {"period": "Master's Degree", "details": "MSc from Madurai Kamaraj University. Summer research fellowships at CDFD and IISc."},
            {"period": "PhD Research", "details": "JNCASR, Bangalore (CSIR-JRF). Researched chromatin factors in neuronal differentiation and development. Collaborated with labs in France and Japan (Charpak / Raman-Charpak Fellow, Rhone-Alpes Regional Fellow)."},
            {"period": "Postdoctoral Fellowship I", "details": "CRCHUM, Montreal (FRQS Postdoctoral Fellow). Investigated mechanisms in epilepsy and amyotrophic lateral sclerosis using zebrafish models."},
            {"period": "Postdoctoral Fellowship II", "details": "Weizmann Institute of Science. Developed behavioural tools to isolate resilient individuals from zebrafish populations and identified regulating molecular factors."},
            {"period": "June 2023 – Present", "details": "Established the Molecular Neurodevelopment Lab at the School of Biology, IISER Thiruvananthapuram."}
        ],
        "interests_outside": "Reading, classical music, outdoors with family, hiking, cooking.",
        "links": {
            "scholar": "https://scholar.google.com/citations?hl=en&user=fxPimXIAAAAJ",
            "linkedin": "https://www.linkedin.com/in/amrutha-swaminathan-2b568717/",
            "twitter": "https://x.com/AmruthaSwamina1"
        }
    },
    "current_members": {
        "doctoral": [
            {
                "id": "greeshma-s",
                "name": "Greeshma S",
                "title": "PhD candidate",
                "joined": "Aug 2023",
                "show_email": True,
                "email": "greeshmas23@iisertvm.ac.in",
                "photo": "assets/img/team/greeshma-s.webp",
                "photo_fallback": "assets/img/team/greeshma-s.jpg",
                "research_summary": "Brain development and neurodevelopmental disorders.",
                "full_bio": "I graduated with an MSc in Biochemistry from School of Biosciences, Mahatma Gandhi University, Kerala. I found the brain to be a fascinating organ since it acts as a central controller of the entire body and works better than a supercomputer. Given its importance, there is a need to understand and treat diseases that affect brain. This led me to join the Molecular Neurodevelopment Lab where I will explore more about neurodevelopmental disorders. Outside of the lab, I like to spend time with family, read literature and watch movies."
            },
            {
                "id": "vartika-srivastava",
                "name": "Vartika Srivastava",
                "title": "Integrated PhD candidate",
                "joined": "Aug 2023",
                "show_email": True,
                "email": "vartika8322@iisertvm.ac.in",
                "photo": "assets/img/team/vartika-srivastava.webp",
                "photo_fallback": "assets/img/team/vartika-srivastava.jpg",
                "research_summary": "Mysteries of brain function and behavioural modeling.",
                "full_bio": "I hold a BSc (Hons) in Botany from Kalindi College, University of Delhi. My fascination with the natural world began at an early age, when I first delved into the fascinating realms of biology. The more I learned, the more I was amazed by the wonders of nature. My interest in understanding the mysteries of brain functioning deepened particularly after reading the book \"Phantoms in the Brain.\" Beyond my research work, I find joy in various creative outlets. I love to sing, play guitar, paint, and cook. Setting and achieving goals is an integral part of my life, as I believe they keep me motivated and push me towards personal and professional growth."
            },
            {
                "id": "dhiviya-cv",
                "name": "Dhiviya C V",
                "title": "PhD candidate",
                "joined": "Jan 2025",
                "show_email": True,
                "email": "dhiviya25@iisertvm.ac.in",
                "photo": "assets/img/team/dhiviya-cv.webp",
                "photo_fallback": "assets/img/team/dhiviya-cv.jpg",
                "research_summary": "Molecular mechanisms that drive zebrafish behavior.",
                "full_bio": "Growing up in a serene village, I developed a deep fascination with the natural world around me. This curiosity about life led me to pursue a postgraduate degree in Zoology. Along the way, I became captivated by the brain—its complexity and the way it coordinates so many functions intrigued me. This led me to join the Molecular Neurodevelopment Lab. Currently, my focus is on the molecular mechanisms that drives zebrafish behavior. I also enjoy gardening, stargazing, music and escaping into books and series."
            },
            {
                "id": "yuvaraj-m",
                "name": "Yuvaraj M",
                "title": "PhD candidate",
                "joined": "July 2025",
                "show_email": True,
                "email": "yuvaraj25@iisertvm.ac.in",
                "photo": "assets/img/team/yuvaraj-m.webp",
                "photo_fallback": "assets/img/team/yuvaraj-m.jpg",
                "research_summary": "Developmental defects in the brain and mechanisms of neurological disorders.",
                "full_bio": "I completed my Master’s in Biotechnology at Bharathidasan University, where I developed a deep curiosity in field neuroscience the study of the brain, a complex organ that shapes who we are. I am particularly fascinated by how the brain develops, and how even small disruptions in this process can lead to neurological disorders. I joined the Molecular Neurodevelopmental Lab to explore the mechanisms behind developmental defects in the brain and to understand how they contribute to the onset of disease. Outside the lab, I enjoy playing sports, reading books and watching movies."
            },
            {
                "id": "pushpinder-singh",
                "name": "Pushpinder Singh",
                "title": "PhD candidate",
                "joined": "Jan 2026",
                "show_email": True,
                "email": "pushpindersingh26@iisertvm.ac.in",
                "photo": "assets/img/team/pushpinder-singh.webp",
                "photo_fallback": "assets/img/team/pushpinder-singh.jpg",
                "research_summary": "Zebrafish behavioural modeling and neurodevelopmental disorders.",
                "full_bio": "I am a graduate student at IISER Thiruvananthapuram, where I also completed my Master’s in Biology. During my Master’s, I worked on various aspects of zebrafish behaviour, which gave me the opportunity to explore how changes in the brain can influence fish behaviour. Building on that experience, I decided to continue working with zebrafish for my PhD and am currently exploring questions related to neurodevelopmental disorders in the Molecular Neurodevelopment Lab. Outside the lab, I enjoy good conversations, trying different foods, exploring new places, and learning new things."
            }
        ],
        "fellow": [
            {
                "id": "athira-ss",
                "name": "Dr Athira S S",
                "title": "DBT BioCARe Fellow",
                "joined": "Sept 2025",
                "show_email": True,
                "email": "athirass@iisertvm.ac.in",
                "photo": "assets/img/team/athira-ss.webp",
                "photo_fallback": "assets/img/team/athira-ss.jpg",
                "research_summary": "Neurotoxicology and nanomaterial safety assessment in zebrafish.",
                "full_bio": "I received my PhD in Biological Sciences (Division of Toxicology) from SCTIMST, TVM, Kerala. My doctoral research focused on evaluating the biocompatibility of TiO₂ nanotubes using both in vitro and in vivo systems. As part of the SERB-Overseas Visiting Doctoral Fellowship (DST, Govt. Of India), I conducted collaborative research at the Toxicology Lab, School of Health Sciences, Purdue University, USA, where I worked on nanomaterial toxicity assessment in zebrafish. I completed my Master’s in Biochemistry from the School of Biosciences, MG University, Kerala. I did my Bachelor's in Industrial Microbiology & Biochemistry from Govt. College for Women, TVM, Kerala. Driven by a strong interest in neurotoxicology and related research areas, I joined MNDL as a DBT BioCAre fellow. Outside the lab, I enjoy spending time with my family, listening to music, dancing, cooking, and exploring nature through photography."
            }
        ],
        "project_students": [
            {
                "id": "arundhathi-indu-valsaraj",
                "name": "Arundhathi Indu Valsaraj",
                "title": "Major Project Student",
                "joined": "July 2025",
                "show_email": False,
                "email": None,
                "photo": "assets/img/team/arundhathi-indu-valsaraj.webp",
                "photo_fallback": "assets/img/team/arundhathi-indu-valsaraj.jpg",
                "research_summary": "Individual variability in stress resilience and links to immune factors.",
                "full_bio": "From designing garden experiments and flipping through encyclopaedias, to spending hours watching nature documentaries, I sold my soul to biology at a very young age. Nothing inspired such wonder and curiosity in me as observing living organisms, thinking about what was happening in their bodies when they went about their lives. The most interesting connections to make were about how these complex organisms' perceptions and decisions boiled down to a series of tiny molecular relays. And how, when these molecular programs get disrupted, the whole organism's functioning is disrupted. I joined MNDL to follow up on this intersection, where we examine how the figurative mind meets the biological brain. Specifically, I work on unraveling individual variability, mainly in terms of stress resilience, and linking it back to variations in immune factors. With this work, I hope to identify immune markers which can predict individual responses to different stressors and treatments, helping us design more effective treatments for neurological and psychiatric disorders. In my free time (if there is any), I enjoy having tea with friends, gossiping, reading, participating in quizzes, and engaging in various hobbies and crafts like beading, nail art and whatever else I remember that week."
            },
            {
                "id": "mrinaliny-s-kurup",
                "name": "Mrinaliny S Kurup",
                "title": "Major Project Student",
                "joined": "July 2025",
                "show_email": False,
                "email": None,
                "photo": "assets/img/team/mrinaliny-s-kurup.webp",
                "photo_fallback": "assets/img/team/mrinaliny-s-kurup.jpg",
                "research_summary": "Mutations in chromatin modifiers and their effect on neurodevelopment and behaviour.",
                "full_bio": "Having spent most of my childhood curious about the world around me, choosing to do science was the natural path ahead. Over the years, I’ve become increasingly curious about the highly regulated processes that shape brain development, and what happens when these mechanisms go awry. This fascination led me to the Molecular Neurodevelopment lab, where I do my small part in helping to unravel the mysteries of the brain. Currently I’m exploring how mutations in chromatin modifiers affect neurodevelopment and behaviour. Outside of work, you’ll find me dancing, painting, writing, or lost in a daydream."
            },
            {
                "id": "natasha-dandotia",
                "name": "Natasha Dandotia",
                "title": "Major Project Student",
                "joined": "Dec 2025",
                "show_email": False,
                "email": None,
                "photo": "assets/img/team/natasha-dandotia.webp",
                "photo_fallback": "assets/img/team/natasha-dandotia.jpg",
                "research_summary": "Interplay between molecular mechanisms and behavioural outcomes.",
                "full_bio": "I've always had a weirdly scattered set of interests (environmental science, microbiology, psychology), somehow all crammed into one undergrad degree, but instead of picking a lane, I kept chasing where they overlap. Turns out that overlap is basically neuroscience, it's biology, but also behaviour! That's what brought me to IISER TVM for my MSc, and it's exactly what drew me to MNDL: to understand how molecular mechanisms and behavioural outcomes play out, rather than just theorising about them. Outside the lab, I'm almost always watching something. I like jumping across genres just to see what different shows are doing differently. Same with music, I'll try pretty much anything once. Also, I love trading recommendations (and opinions) on absolutely everything."
            },
            {
                "id": "r-subhashree",
                "name": "R Subhashree",
                "title": "Major Project Student",
                "joined": "Jan 2026",
                "show_email": False,
                "email": None,
                "photo": "assets/img/team/r-subhashree.webp",
                "photo_fallback": "assets/img/team/r-subhashree.jpg",
                "research_summary": "Developmental biology and neuroscience using zebrafish.",
                "full_bio": "I am a 5th-year BS-MS Biology student at IISER Thiruvananthapuram. I have always been fascinated by the workings of the brain and how connections among neurons can come together to create such complex circuitry. My interests lie at the intersection of developmental biology and neuroscience, and I look forward to uncovering the intricacies of these processes using zebrafish as a model organism. Outside the lab, I love reading books, watching fun game shows and solving interesting puzzles."
            },
            {
                "id": "suvetha-v",
                "name": "Suvetha V",
                "title": "Major Project Student",
                "joined": "Aug 2024",
                "show_email": False,
                "email": None,
                "photo": "assets/img/team/suvetha-v.webp",
                "photo_fallback": "assets/img/team/suvetha-v.jpg",
                "research_summary": "Molecular-level changes and their influence on neuronal systems and behaviour.",
                "full_bio": "I am a fifth-year BS-MS student at IISER-TVM, with a longstanding fascination for neuroscience. What began as a childhood curiosity was rekindled when I started reading research papers and discovering the many unanswered questions in the field. I joined the Molecular Neurodevelopment Lab, where I am interested in understanding how molecular-level changes influence neuronal systems and ultimately shape behaviour. Beyond science, I enjoy dancing, solving puzzles and getting lost in music."
            }
        ]
    },
    "alumni": [
        {
            "id": "aleena-krishna-sv",
            "name": "Aleena Krishna S V",
            "role": "Major Project Student",
            "tenure": "2024–25",
            "destination": "Tvaster Genkalp, IIT Madras Research Park, Chennai, India",
            "honors": None,
            "photo": "assets/img/team/alumni-aleena-krishna.webp",
            "photo_fallback": "assets/img/team/alumni-aleena-krishna.jpg"
        },
        {
            "id": "anagha-muralidharan",
            "name": "Anagha Muralidharan",
            "role": "Major Project student",
            "tenure": "2024–25",
            "destination": "Charité-Universitätsmedizin, Berlin, Germany",
            "honors": "Awarded Best Undergraduate Researcher in Biology (2025)",
            "photo": None,
            "photo_fallback": None
        },
        {
            "id": "anagha-prakash",
            "name": "Anagha Prakash",
            "role": "Major Project student",
            "tenure": "2025–26",
            "destination": "Max Planck Institute for Biological Intelligence, Germany",
            "honors": "Awarded Best Undergraduate Researcher (2026)",
            "photo": "assets/img/team/alumni-anagha-prakash.webp",
            "photo_fallback": "assets/img/team/alumni-anagha-prakash.jpg"
        },
        {
            "id": "ks-niranjan",
            "name": "K S Niranjan",
            "role": "Major Project student",
            "tenure": "2025–26",
            "destination": "Ulm University, Ulm, Germany",
            "honors": "Silver Medal in Biology",
            "photo": "assets/img/team/alumni-ks-niranjan.webp",
            "photo_fallback": "assets/img/team/alumni-ks-niranjan.jpg"
        },
        {
            "id": "yuktha-nile",
            "name": "Yuktha Nile",
            "role": "Major Project student",
            "tenure": "2025–26",
            "destination": "IISER Pune, India",
            "honors": None,
            "photo": "assets/img/team/alumni-yuktha-nile.webp",
            "photo_fallback": "assets/img/team/alumni-yuktha-nile.jpg"
        },
        {
            "id": "soujatya-banerjee",
            "name": "Soujatya Banerjee",
            "role": "MS by Research student",
            "tenure": "2025–26",
            "destination": None,
            "honors": None,
            "photo": "assets/img/team/alumni-soujatya-banerjee.webp",
            "photo_fallback": "assets/img/team/alumni-soujatya-banerjee.jpg"
        },
        {
            "id": "samyukta-anand",
            "name": "Samyukta Anand",
            "role": "Major Project student",
            "tenure": "2025–26",
            "destination": None,
            "honors": "Won Best Poster Presentation at NCURB, Dec 2024",
            "photo": "assets/img/team/alumni-samyukta-anand.webp",
            "photo_fallback": "assets/img/team/alumni-samyukta-anand.jpg"
        }
    ],
    "alumni_group_photo": {
        "caption": "MNDL Alumni & Lab Site Photo",
        "webp": "assets/img/team/alumni-group-2024.webp",
        "jpg": "assets/img/team/alumni-group-2024.jpg"
    },
    "minor_project_students": [
        {"name": "Gopika Santhosh", "school": "School of Chemistry", "year": "2026"},
        {"name": "Shaktidhar V", "school": "School of Physics", "year": "2026"},
        {"name": "Shahnaz", "school": "School of Biology", "year": "2025"},
        {"name": "Sudeshna Mukherjee", "school": "School of Chemistry", "year": "2025"},
        {"name": "Akshara M", "school": "School of Mathematics", "year": "2024"},
        {"name": "Kannanunni R", "school": "School of Chemistry", "year": "2024"}
    ],
    "interns": [
        {"name": "Aashlesha Chavan", "institution": "IISER Thiruvananthapuram"},
        {"name": "Aayush Manchalwar", "institution": "IISER Pune"},
        {"name": "Akshat Manocha", "institution": "IISER Thiruvananthapuram"},
        {"name": "Alfin John R", "institution": "IISER Thiruvananthapuram"},
        {"name": "Anand Karthik", "institution": "IISER Pune"},
        {"name": "Anika Patil", "institution": "IISER Thiruvananthapuram"},
        {"name": "Arshia Kulshrestha", "institution": "IISER Thiruvananthapuram"},
        {"name": "Kavya Charita", "institution": "IISER Tirupati"},
        {"name": "Krishnendu R Kumar", "institution": "IISER Thiruvananthapuram"},
        {"name": "Pearl", "institution": "IISER Thiruvananthapuram"},
        {"name": "Sharmila Dhanapal", "institution": "Tamil Nadu Agricultural University, Coimbatore"},
        {"name": "Shivam Baranwal", "institution": "IISER Thiruvananthapuram"},
        {"name": "Shrayansh Tiwari", "institution": "IISER Thiruvananthapuram"},
        {"name": "Sidharth Jagan", "institution": "IISER Thiruvananthapuram"}
    ]
}

os.makedirs('data', exist_ok=True)
with open('data/people.json', 'w', encoding='utf-8') as f:
    json.dump(people_data, f, indent=2, ensure_ascii=False)
print("Saved data/people.json successfully!")
