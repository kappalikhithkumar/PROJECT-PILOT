from flask import Flask, render_template, request

app = Flask(__name__)

PROJECT_LIBRARY = [
    {
        "id": 3,
        "title": "AI Study Planner",
        "category": "Education",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "4",
        "domain": "Education",
        "skills": ["Python", "Machine Learning", "JavaScript", "React"],
        "description": "Create a study planner that recommends learning goals, priorities, and schedules for students.",
        "accent": "#00a6a6",
        "badge": "Productive"
    },
    {
        "id": 4,
        "title": "Digital Attendance Tracker",
        "category": "Education",
        "difficulty": "Easy",
        "duration": "4",
        "team_size": "2",
        "domain": "Education",
        "skills": ["Python", "Flask", "SQLite", "HTML/CSS"],
        "description": "Track attendance and notify students or staff about low participation and absences.",
        "accent": "#ff8f5a",
        "badge": "Useful"
    },
    {
        "id": 5,
        "title": "Health Reminder Assistant",
        "category": "Healthcare",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "3",
        "domain": "Healthcare",
        "skills": ["Python", "JavaScript", "React", "MongoDB"],
        "description": "Send reminders for medication, hydration, and wellness routines to improve daily habits.",
        "accent": "#27b579",
        "badge": "Impactful"
    },
    {
        "id": 6,
        "title": "Smart Waste Bin Monitor",
        "category": "Environment",
        "difficulty": "Difficult",
        "duration": "12",
        "team_size": "5+",
        "domain": "Environment",
        "skills": ["Python", "IoT", "Arduino", "JavaScript"],
        "description": "Monitor bin fullness and optimize collection routes to reduce waste overflow and cost.",
        "accent": "#1db8c7",
        "badge": "Sustainable"
    },
    {
        "id": 7,
        "title": "Campus Event Organizer",
        "category": "Business",
        "difficulty": "Moderate",
        "duration": "4",
        "team_size": "3",
        "domain": "Business",
        "skills": ["JavaScript", "React", "HTML/CSS", "Node"],
        "description": "Help campus clubs manage events, attendance, and promotions in one place.",
        "accent": "#d96dfb",
        "badge": "Community"
    },
    {
        "id": 8,
        "title": "AI Resume Reviewer",
        "category": "Career",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "3",
        "domain": "Software/AI/ML",
        "skills": ["Python", "Machine Learning", "NLP", "JavaScript"],
        "description": "Analyze resumes and suggest improvements for keywords, structure, and skills matching.",
        "accent": "#3b6cf7",
        "badge": "Smart"
    },
    {
        "id": 9,
        "title": "Campus Safety Alert App",
        "category": "Security",
        "difficulty": "Difficult",
        "duration": "12",
        "team_size": "5+",
        "domain": "Cybersecurity",
        "skills": ["Python", "JavaScript", "React", "MySQL"],
        "description": "Share incident reports, emergency alerts, and quick safety checks across campus locations.",
        "accent": "#ff5979",
        "badge": "Urgent"
    },
    {
        "id": 10,
        "title": "Smart Irrigation Monitor",
        "category": "Agriculture",
        "difficulty": "Difficult",
        "duration": "12",
        "team_size": "5+",
        "domain": "Agriculture",
        "skills": ["Python", "IoT", "Arduino", "JavaScript"],
        "description": "Use IoT sensors to monitor soil and moisture conditions and improve irrigation efficiency.",
        "accent": "#60b33c",
        "badge": "Efficient"
    },
    {
        "id": 12,
        "title": "Personal Finance Tracker",
        "category": "Finance",
        "difficulty": "Moderate",
        "duration": "4",
        "team_size": "2",
        "domain": "Finance",
        "skills": ["Python", "Flask", "SQLite", "JavaScript"],
        "description": "Track spending, savings goals, and monthly budgets using an intuitive dashboard.",
        "accent": "#f3a736",
        "badge": "Practical"
    },
    {
        "id": 13,
        "title": "CodeMentor AI - Learn From Your Own Coding Mistakes",
        "category": "AI / ML",
        "difficulty": "Difficult",
        "duration": "8",
        "team_size": "2",
        "domain": "Software/AI/ML",
        "skills": ["Python", "LLM APIs", "AST Parsing", "Vector DB", "React", "FastAPI"],
        "description": "Tracks coding mistakes using AST analysis and vector search, recognizes when the same type of mistake keeps occurring, and surfaces relevant fixes from a personal mistake database that learns a developer's patterns over time.",
        "implementation_steps": [
            "Capture coding errors from the editor or terminal, including the source location and surrounding code.",
            "Parse Python files with the AST module and extract useful error context without executing the code.",
            "Store each mistake, its context, and its suggested fix; use a vector database to find similar past mistakes.",
            "When a similar mistake appears again, show how often it occurred and display the most relevant saved fix.",
            "Build a dashboard for browsing mistake history, reviewing patterns, and managing saved fixes.",
            "Test with repeated examples of common errors, then package the tool and document its privacy and setup requirements."
        ],
        "accent": "#1f7af6",
        "badge": "AI / EdTech"
    },
    {
        "id": 14,
        "title": "GitGhost - Bug Prediction from Git History",
        "category": "AI / ML",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "2",
        "domain": "Software/AI/ML",
        "skills": ["Machine Learning", "GitPython", "NLP", "Streamlit", "scikit-learn", "Pandas"],
        "description": "Analyzes a Git repository's commit history, code churn, changed files, and developer comments to predict which files are most likely to contain the next bug and help teams prioritize testing.",
        "implementation_steps": [
            "Accept a GitHub or local Git repository as input.",
            "Extract commit history, code churn, changed files, and developer comments using GitPython.",
            "Convert repository history into ML features such as change counts, lines added or deleted, and modification frequency.",
            "Prepare bug-history data and train a scikit-learn model to estimate bug risk.",
            "Predict which files are most likely to contain the next bug.",
            "Build a Streamlit dashboard showing files, risk scores, commit history, and priority testing targets."
        ],
        "accent": "#8c5cf0",
        "badge": "ML / DevTools"
    },
    {
        "id": 15,
        "title": "QueryQuest - Gamified SQL Learning",
        "category": "Education",
        "difficulty": "Moderate",
        "duration": "6",
        "team_size": "2",
        "domain": "Education",
        "skills": ["Python", "Flask", "PostgreSQL", "React", "Reinforcement Learning"],
        "description": "A gamified SQL learning platform that adapts question difficulty based on a learner's answers, with leaderboards, streaks, and complex-query boss battles for interview practice.",
        "implementation_steps": [
            "Build a web application with student registration and login.",
            "Create an SQL question bank with beginner, intermediate, and advanced queries.",
            "Provide an SQL editor where students can run queries against a practice PostgreSQL database.",
            "Compare each student's result with the expected result and record correct and incorrect attempts.",
            "Adapt question difficulty according to the student's performance.",
            "Add points, streaks, leaderboards, and complex-query boss battles.",
            "Store progress and topic-wise performance to recommend extra practice for weaker topics."
        ],
        "accent": "#00a6a6",
        "badge": "EdTech / DB"
    },
    {
        "id": 16,
        "title": "AlgoViz Pro - Algorithm Visualizer and Complexity Predictor",
        "category": "Education",
        "difficulty": "Difficult",
        "duration": "8",
        "team_size": "2-3",
        "domain": "Education",
        "skills": ["JavaScript", "D3.js", "WebAssembly", "C++", "Python", "Machine Learning", "React"],
        "description": "Visualizes supported algorithms in real time and analyzes submitted code to predict its time and space complexity, such as O(n^2) or O(log n).",
        "implementation_steps": [
            "Create a web-based code editor for entering algorithms.",
            "Analyze submitted code to identify loops, recursion, comparisons, and data-structure operations.",
            "Build real-time visualizations for supported algorithms using JavaScript and D3.js.",
            "Animate algorithms step by step so users can see how data changes.",
            "Prepare examples with known time and space complexity and build a model to predict complexity.",
            "Predict complexity such as O(n), O(log n), or O(n^2).",
            "Display the visualization with predicted time and space complexity."
        ],
        "accent": "#60b33c",
        "badge": "Algo / ML"
    },
    {
        "id": 17,
        "title": "PhishNet - Zero-Day Phishing Detection",
        "category": "Cybersecurity",
        "difficulty": "Difficult",
        "duration": "8",
        "team_size": "2-3",
        "domain": "Cybersecurity",
        "skills": ["JavaScript", "Python", "Machine Learning", "Random Forest", "BERT", "Chrome Extension API", "Flask"],
        "description": "A browser extension that analyzes URL structure, page content, SSL information, and domain age to flag possible new phishing sites using behavioral machine learning rather than relying only on known-site blacklists.",
        "implementation_steps": [
            "Build a browser extension using the Chrome Extension API.",
            "Collect URL and page features such as URL structure, DOM characteristics, SSL information, and domain details.",
            "Prepare a dataset containing phishing and legitimate websites.",
            "Train a classifier such as Random Forest or a suitable NLP model.",
            "Create an API that receives extracted features and returns a phishing-risk prediction.",
            "Connect the browser extension to the prediction API.",
            "Show a clear safe, suspicious, or high-risk result to the user.",
            "Test the system using known phishing and legitimate examples."
        ],
        "accent": "#ff5979",
        "badge": "Security / ML"
    },
    {
        "id": 18,
        "title": "PaperPilot - Research Paper Recommender and Gap Finder",
        "category": "AI / ML",
        "difficulty": "Difficult",
        "duration": "10",
        "team_size": "2-3",
        "domain": "Software/AI/ML",
        "skills": ["NLP", "BERT", "SciBERT", "Embeddings", "Vector DB", "FastAPI", "React", "Neo4j"],
        "description": "Recommends research papers for a topic and analyzes their citation network to highlight areas that may be underexplored, helping students discover research directions.",
        "implementation_steps": [
            "Create a page where users can enter a research topic.",
            "Collect or import paper titles, abstracts, keywords, authors, and citations.",
            "Convert paper text into embeddings using BERT, SciBERT, or a suitable embedding model.",
            "Store embeddings in a vector database and retrieve papers related to the topic.",
            "Display recommended papers with relevant information.",
            "Build a citation network using Neo4j.",
            "Analyze citation relationships and frequently studied areas.",
            "Highlight possible research gaps based on the available paper and citation data."
        ],
        "accent": "#3b6cf7",
        "badge": "NLP / Research"
    },
    {
        "id": 19,
        "title": "BugHunt - Multiplayer Code Debugging Game",
        "category": "Education",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "2-3",
        "domain": "Education",
        "skills": ["Node.js", "Socket.io", "React", "MongoDB", "Docker", "JWT"],
        "description": "A real-time multiplayer game where players race to fix the same buggy code, earn points, and compete in tournaments, rankings, and a daily bug challenge.",
        "implementation_steps": [
            "Create user registration, login, and player profiles.",
            "Prepare a database of buggy programming problems.",
            "Create multiplayer rooms using Node.js and Socket.io.",
            "Give participating players the same buggy code and start a timer.",
            "Let players edit and submit their fixes.",
            "Automatically test submissions and award points based on correctness and speed.",
            "Store scores and maintain an Elo-style rating system.",
            "Add leaderboards, tournaments, and a daily Bug of the Day challenge."
        ],
        "accent": "#d96dfb",
        "badge": "Gaming / Web"
    },
    {
        "id": 20,
        "title": "CipherLab - Interactive Cryptography Playground",
        "category": "Cybersecurity",
        "difficulty": "Moderate",
        "duration": "8",
        "team_size": "2",
        "domain": "Cybersecurity",
        "skills": ["Python", "Flask", "WebCrypto API", "React", "WebAssembly", "PyCryptodome"],
        "description": "An interactive learning platform for classical and modern ciphers, with step-by-step animations, cipher-breaking challenges, and controlled demonstrations of cryptography weaknesses.",
        "implementation_steps": [
            "Build a web interface for selecting cryptographic algorithms.",
            "Implement classical ciphers such as Caesar and Vigenere.",
            "Implement demonstrations of modern cryptography such as AES, RSA, and ECC.",
            "Let users enter plaintext or ciphertext and perform encryption or decryption.",
            "Add step-by-step animations showing how each algorithm works.",
            "Create Break the Cipher challenges where users attempt to recover plaintext or keys.",
            "Add controlled, educational demonstrations of cryptographic weaknesses and attack concepts.",
            "Test every algorithm with known inputs and outputs."
        ],
        "accent": "#8e7cf6",
        "badge": "Security"
    },
    {
        "id": 21,
        "title": "DataDrama - Automated Data Storytelling",
        "category": "Data Science",
        "difficulty": "Moderate",
        "duration": "6",
        "team_size": "2",
        "domain": "Data Science",
        "skills": ["Python", "Pandas", "LLM APIs", "Plotly", "Streamlit", "scikit-learn"],
        "description": "Turns an uploaded CSV or Excel dataset into an automatically cleaned, analyzed story with charts and plain-language explanations of trends and patterns.",
        "implementation_steps": [
            "Create a web interface for uploading CSV or Excel files.",
            "Read the dataset using Pandas.",
            "Identify missing values, duplicates, data types, and other basic data-quality issues.",
            "Clean the dataset and perform exploratory analysis.",
            "Detect useful patterns, trends, comparisons, and relationships.",
            "Generate charts using Plotly.",
            "Use an LLM API to turn important findings into natural-language explanations.",
            "Present charts and explanations together in a Streamlit dashboard."
        ],
        "accent": "#f3a736",
        "badge": "Data / NLP"
    },
    {
        "id": 22,
        "title": "APISpy - API Breaking Change Detector",
        "category": "Web / Full Stack",
        "difficulty": "Moderate",
        "duration": "6",
        "team_size": "2",
        "domain": "Web / Full Stack",
        "skills": ["Python", "NLP", "Diff Algorithms", "GitHub Actions", "FastAPI", "Docker"],
        "description": "Monitors API specification versions, detects potentially breaking changes such as removed fields or changed types, and alerts developers before dependent applications break.",
        "implementation_steps": [
            "Connect the system to API specifications or API versions.",
            "Collect the older and newer API definitions.",
            "Compare endpoints, fields, parameters, data types, and required or optional properties.",
            "Use diff algorithms to identify changes.",
            "Classify field removals and type changes as potentially breaking changes.",
            "Generate a readable breaking-change report.",
            "Integrate the checker with GitHub Actions so it runs automatically when API changes are committed.",
            "Send developers an alert or report before dependent applications are affected."
        ],
        "accent": "#1db8c7",
        "badge": "DevOps"
    },
    {
        "id": 23,
        "title": "RegexWizard - Natural Language to Regex Generator",
        "category": "Web / Full Stack",
        "difficulty": "Moderate",
        "duration": "6",
        "team_size": "2",
        "domain": "Web / Full Stack",
        "skills": ["NLP", "Transformers", "T5", "BART", "Python", "React", "FastAPI"],
        "description": "Converts plain-English descriptions into regular expressions, verifies them with generated test cases, and explains how each part of the expression works.",
        "implementation_steps": [
            "Create a text input where users describe a pattern in plain English.",
            "Generate a candidate regular expression using an NLP or transformer model.",
            "Validate the generated expression for syntax errors.",
            "Generate test strings that should and should not match.",
            "Run the expression against the test cases.",
            "Show matching results and identify incorrect cases.",
            "Explain the important parts of the expression.",
            "Allow users to edit and retest the expression."
        ],
        "accent": "#d96dfb",
        "badge": "NLP"
    },
    {
        "id": 24,
        "title": "LogLens - Anomaly Detection in Server Logs",
        "category": "AI / ML",
        "difficulty": "Difficult",
        "duration": "8",
        "team_size": "2-3",
        "domain": "Software/AI/ML",
        "skills": ["Python", "ELK Stack", "Isolation Forest", "LSTM Autoencoders", "Grafana", "Docker"],
        "description": "Reads server logs in real time and uses unsupervised machine learning to detect unusual behavior such as attacks, failures, or memory leaks without requiring labeled examples.",
        "implementation_steps": [
            "Collect server logs from a sample application or server.",
            "Parse logs into structured fields such as time, IP, request, status, and error information.",
            "Convert log events into features suitable for machine learning.",
            "Use an unsupervised method such as Isolation Forest or an LSTM autoencoder to identify unusual behavior.",
            "Calculate anomaly scores for incoming log events.",
            "Store detected anomalies for later investigation.",
            "Visualize normal and anomalous activity using Grafana.",
            "Package the system with Docker and test it with simulated failures or unusual traffic."
        ],
        "accent": "#ff8f5a",
        "badge": "ML / DevOps"
    },
    {
        "id": 25,
        "title": "SkillGraph - Resume and Job Match with Skill Gap Analysis",
        "category": "Web / Full Stack",
        "difficulty": "Difficult",
        "duration": "8",
        "team_size": "2-3",
        "domain": "Web / Full Stack",
        "skills": ["NLP", "Neo4j", "Embeddings", "React", "FastAPI", "spaCy"],
        "description": "Compares a resume with a target job description, builds a graph of skills, highlights missing or weak skills, and recommends learning areas or courses.",
        "implementation_steps": [
            "Create a resume upload interface and a target-job-description input.",
            "Extract skills, education, projects, and experience from resumes using NLP.",
            "Extract required skills and qualifications from the job description.",
            "Compare resume skills with job requirements using embeddings or similarity methods.",
            "Build a knowledge or skill graph using Neo4j.",
            "Calculate a match score and clearly show matching skills.",
            "Identify missing or weak skills as skill gaps.",
            "Recommend learning areas or courses for missing skills."
        ],
        "accent": "#8e7cf6",
        "badge": "NLP / Graph"
    },
    {
        "id": 26,
        "title": "TestForge - Unit Test Generator with Mutation Testing",
        "category": "AI / ML",
        "difficulty": "Difficult",
        "duration": "10",
        "team_size": "2-3",
        "domain": "Software/AI/ML",
        "skills": ["Python", "AST", "LLM APIs", "Pytest", "Mutation Testing", "mutmut", "Docker"],
        "description": "Generates unit tests for Python or Java code and validates their quality with mutation testing to check whether the tests catch introduced bugs.",
        "implementation_steps": [
            "Allow users to upload Python or Java source code.",
            "Parse source code to identify functions, branches, parameters, return values, and testable paths.",
            "Use an LLM API to generate unit tests.",
            "Run generated tests with a suitable framework such as Pytest.",
            "Introduce controlled mutations into the source using mutation testing.",
            "Run the generated tests against the mutated versions.",
            "Measure how many mutations the tests detect.",
            "Generate a report showing test results and mutation score.",
            "Package the system with Docker for repeatable execution."
        ],
        "accent": "#00a6a6",
        "badge": "Testing / AI"
    },
    {
        "id": 27,
        "title": "PolyGlotCode - Semantic Code Translation",
        "category": "Compilers / Systems",
        "difficulty": "Difficult",
        "duration": "12",
        "team_size": "3",
        "domain": "Compilers / Systems",
        "skills": ["Compilers", "AST", "Transformers", "Python", "WebAssembly", "Docker", "CodeT5"],
        "description": "Translates programs between languages and checks semantic equivalence by parsing code, running test cases against both versions, and comparing their results.",
        "implementation_steps": [
            "Create a source-code editor and let users select source and target languages.",
            "Parse the source program into an Abstract Syntax Tree.",
            "Use a code-translation model or transformer to generate the target-language program.",
            "Parse and compile the translated program.",
            "Generate common test cases for the source program.",
            "Run the same test cases against the source and translated programs.",
            "Compare outputs and identify semantic mismatches.",
            "Display whether translation passed the equivalence checks.",
            "Use Docker or WebAssembly where needed to isolate and safely run code."
        ],
        "accent": "#60b33c",
        "badge": "Compilers / AI"
    }
]


def normalize_skills(skills):
    if isinstance(skills, str):
        return [skill.strip() for skill in skills.split(",") if skill.strip()]
    if isinstance(skills, list):
        return [str(skill).strip() for skill in skills if str(skill).strip()]
    return []


def build_recommendations(profile):
    query_skills = normalize_skills(profile.get("skills", []))
    domain = profile.get("domain", "")
    difficulty = profile.get("difficulty", "")
    duration = str(profile.get("duration", ""))
    team_size = str(profile.get("team_size", ""))

    max_score = len(set(query_skills)) * 18
    max_score += 30 if domain else 0
    max_score += 16 if difficulty else 0
    max_score += 12 if duration else 0
    max_score += 10 if team_size else 0

    scored = []
    for project in PROJECT_LIBRARY:
        score = 0
        proj_skills = set(project.get("skills", []))
        overlap = len(set(query_skills) & proj_skills)
        score += overlap * 18

        if domain and project.get("domain") == domain:
            score += 30
        if difficulty and project.get("difficulty") == difficulty:
            score += 16
        if duration and str(project.get("duration")) == duration:
            score += 12
        if team_size and str(project.get("team_size")) == team_size:
            score += 10
        if score <= 0:
            score = 5

        scored.append({**project, "match_score": score})

    scored.sort(key=lambda item: (-item["match_score"], item["title"]))
    for project in scored:
        project["match_score"] = round(project["match_score"] / max_score * 100) if max_score else 0

    return scored


@app.route("/profile", methods=["POST", "GET"])
def profile():
    if request.method == "GET":
        return render_template("profile.html")

    info = request.get_json(silent=True) or {}
    username = info.get("username", "Guest")
    skills = normalize_skills(info.get("skills", []))
    team_size = info.get("team_size")
    duration = info.get("duration")
    domain = info.get("domain")
    difficulty = info.get("difficulty")

    print("Skills:", skills)
    print("Team Size:", team_size)
    print("Duration:", duration)
    print("Domain:", domain)
    print("Difficulty:", difficulty)

    return {
        "message": "Profile received",
        "username": username,
        "redirect": "/recommendations?username=" + str(username) + "&skills=" + ",".join(skills) + "&team_size=" + str(team_size) + "&duration=" + str(duration) + "&domain=" + str(domain) + "&difficulty=" + str(difficulty)
    }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/problems")
def problems():
    return render_template("problems.html")


@app.route("/analyze")
def analyze():
    return render_template("analyze.html")


@app.route("/opportunity")
def oppurtunity():
    return render_template("opportunity.html")


@app.route("/recommendations")
def recommendations():
    profile = {
        "username": request.args.get("username", "Guest"),
        "skills": normalize_skills(request.args.get("skills", "")),
        "team_size": request.args.get("team_size", "3"),
        "duration": request.args.get("duration", "4"),
        "domain": request.args.get("domain", "Software/AI/ML"),
        "difficulty": request.args.get("difficulty", "Moderate")
    }

    recommendations_list = build_recommendations(profile)
    batches = [recommendations_list[i:i+3] for i in range(0, len(recommendations_list), 3)]

    return render_template(
        "recommendations.html",
        profile=profile,
        recommendations=recommendations_list,
        batches=batches,
        batch_count=len(batches)
    )


if __name__ == "__main__":
    app.run(debug=True)


    