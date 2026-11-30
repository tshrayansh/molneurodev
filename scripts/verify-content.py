#!/usr/bin/env python3
"""
Verify content accuracy, anti-hallucination rules, and inventory counts.
"""
import json, os, sys, re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BASE_DIR)

def test_publications():
    with open('data/publications.json') as f:
        pubs = json.load(f)
    assert len(pubs) == 18, f"Expected 18 publications, got {len(pubs)}"
    
    # Check DOIs have no trailing full stop
    for p in pubs:
        if p.get('doi'):
            assert not p['doi'].endswith('.'), f"Trailing period in DOI: {p['doi']}"
            assert p['doi'].startswith('https://doi.org/'), f"Invalid DOI format: {p['doi']}"

    # Verify only verified DOIs exist
    known_dois = {
        "https://doi.org/10.1016/j.neuroscience.2024.12.013",
        "https://doi.org/10.1016/j.physbeh.2024.114696",
        "https://doi.org/10.1111/jne.13229"
    }
    actual_dois = {p['doi'] for p in pubs if p.get('doi')}
    assert actual_dois == known_dois, f"Unexpected DOIs found: {actual_dois - known_dois}"

    # Check pre_lab flags
    lab_pubs = [p for p in pubs if not p['pre_lab']]
    pre_lab_pubs = [p for p in pubs if p['pre_lab']]
    assert len(lab_pubs) == 2, f"Expected 2 lab publications (2024), got {len(lab_pubs)}"
    assert len(pre_lab_pubs) == 16, f"Expected 16 pre-lab publications, got {len(pre_lab_pubs)}"

    # Check diacritics
    samarut_paper = next(p for p in pubs if 'Gamma-aminobutyric' in p['title'])
    assert "Samarut É" in samarut_paper['authors'], "Missing diacritic Samarut É"
    assert "Riché R" in samarut_paper['authors'], "Missing diacritic Riché R"

    print("✓ test_publications passed: 18 publications verified.")

def test_people():
    with open('data/people.json') as f:
        data = json.load(f)

    # PI
    pi = data['pi']
    assert pi['name'] == "Amrutha Swaminathan"
    assert pi['title'] == "Principal Investigator"
    assert "Assistant Professor" not in json.dumps(data)
    assert "Associate Professor" not in json.dumps(data)
    assert "Professor" not in pi['title']

    # Current Members
    docs = data['current_members']['doctoral']
    assert len(docs) == 5, f"Expected 5 doctoral candidates, got {len(docs)}"
    doc_names = {d['name'] for d in docs}
    expected_docs = {"Greeshma S", "Vartika Srivastava", "Dhiviya C V", "Yuvaraj M", "Pushpinder Singh"}
    assert doc_names == expected_docs, f"Mismatch in doctoral members: {doc_names ^ expected_docs}"

    fellows = data['current_members']['fellow']
    assert len(fellows) == 1
    assert fellows[0]['name'] == "Dr Athira S S"
    assert fellows[0]['title'] == "DBT BioCARe Fellow"

    projects = data['current_members']['project_students']
    assert len(projects) == 5, f"Expected 5 project students, got {len(projects)}"
    proj_names = {p['name'] for p in projects}
    expected_proj = {"Arundhathi Indu Valsaraj", "Mrinaliny S Kurup", "Natasha Dandotia", "R Subhashree", "Suvetha V"}
    assert proj_names == expected_proj, f"Mismatch in project students: {proj_names ^ expected_proj}"

    # Alumni
    alumni = data['alumni']
    assert len(alumni) == 7, f"Expected 7 alumni, got {len(alumni)}"
    alumni_names = {a['name'] for a in alumni}
    expected_alumni = {
        "Aleena Krishna S V", "Anagha Muralidharan", "Anagha Prakash",
        "K S Niranjan", "Yuktha Nile", "Soujatya Banerjee", "Samyukta Anand"
    }
    assert alumni_names == expected_alumni, f"Mismatch in alumni: {alumni_names ^ expected_alumni}"

    # Minor Project Students
    minors = data['minor_project_students']
    assert len(minors) == 6, f"Expected 6 minor project students, got {len(minors)}"
    minor_names = {m['name'] for m in minors}
    expected_minors = {"Gopika Santhosh", "Shaktidhar V", "Shahnaz", "Sudeshna Mukherjee", "Akshara M", "Kannanunni R"}
    assert minor_names == expected_minors, f"Mismatch in minor students: {minor_names ^ expected_minors}"

    # Interns
    interns = data['interns']
    assert len(interns) == 14, f"Expected 14 interns, got {len(interns)}"
    intern_names = {it['name'] for it in interns}
    expected_interns = {
        "Aashlesha Chavan", "Aayush Manchalwar", "Akshat Manocha", "Alfin John R",
        "Anand Karthik", "Anika Patil", "Arshia Kulshrestha", "Kavya Charita",
        "Krishnendu R Kumar", "Pearl", "Sharmila Dhanapal", "Shivam Baranwal",
        "Shrayansh Tiwari", "Sidharth Jagan"
    }
    assert intern_names == expected_interns, f"Mismatch in interns: {intern_names ^ expected_interns}"

    print("✓ test_people passed: All 1 PI, 11 current members, 7 alumni, 6 minor students, 14 interns verified.")

def test_news():
    with open('data/news.json') as f:
        news = json.load(f)
    assert len(news) == 37, f"Expected 37 news items, got {len(news)}"

    # Check SCIS spelling
    scis_item = next(n for n in news if "SCIS" in n['text'])
    assert "SCIS" in scis_item['text']
    assert "Jawaharlal Nehru University" in scis_item['text']

    # Check IBRO undated
    ibro_item = next(n for n in news if "Rising Star" in n['text'])
    assert ibro_item['date'] == "Undated"

    print("✓ test_news passed: 37 news dispatches verified.")

def test_anti_hallucination_and_filler():
    # Scan all html, js, and json files
    forbidden = ["lorem ipsum", "dolor sit amet", "consectetur adipiscing", "©2022", "wixsite.com/media/"]
    for root, _, files in os.walk(BASE_DIR):
        if any(skip in root for skip in ['.git', 'assets-raw', 'tmp', '_site']):
            continue
        for file in files:
            if file.endswith(('.html', '.js', '.json', '.md', '.css')):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read().lower()
                    for term in forbidden:
                        assert term not in content, f"Forbidden term '{term}' found in {filepath}"
    print("✓ test_anti_hallucination_and_filler passed: Zero filler, zero Wix media URLs, zero outdated copyright.")

if __name__ == '__main__':
    test_publications()
    test_people()
    test_news()
    test_anti_hallucination_and_filler()
    print("\nALL CONTENT TESTS PASSED SUCCESSFULLY!")
