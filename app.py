from flask import Flask, render_template, request

app = Flask(__name__)

PROJECT_LIBRARY = [
    {
        "id": 1,
        "title": "Smart Canteen Pre-Ordering System",
        "category": "Campus Services",
        "difficulty": "Moderate",
        "duration": "4",
        "team_size": "3",
        "domain": "Computer Science / Software",
        "skills": ["Python", "Flask", "JavaScript", "SQLite", "HTML/CSS"],
        "description": "Let students order food before reaching the canteen and track live status from their phone.",
        "accent": "#1f7af6",
        "badge": "High demand"
    },
    {
        "id": 2,
        "title": "Campus Food Queue Management",
        "category": "Campus Services",
        "difficulty": "Easy",
        "duration": "2",
        "team_size": "2",
        "domain": "Computer Science / Software",
        "skills": ["JavaScript", "HTML/CSS", "Python", "SQLite"],
        "description": "Display queue length and waiting time so students can plan their visit to the canteen better.",
        "accent": "#8c5cf0",
        "badge": "Popular"
    },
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
        "domain": "Artificial Intelligence",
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
        "id": 11,
        "title": "Skill Match Dashboard",
        "category": "Career",
        "difficulty": "Easy",
        "duration": "2",
        "team_size": "1",
        "domain": "Computer Science / Software",
        "skills": ["Python", "JavaScript", "React", "SQLite"],
        "description": "Match student skills to suitable internships and projects using a lightweight dashboard.",
        "accent": "#8e7cf6",
        "badge": "Starter"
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
        if not query_skills:
            score += 8

        if score <= 0:
            score = 5

        scored.append({**project, "match_score": score})

    scored.sort(key=lambda item: (-item["match_score"], item["title"]))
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
        "domain": request.args.get("domain", "Computer Science / Software"),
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


    