from flask import Flask, render_template, request, jsonify
import sqlite3
from datetime import datetime


app = Flask(__name__)


# =========================
# DATABASE INITIALIZATION
# =========================

def init_db():

    conn = sqlite3.connect("project_pilot.db")

    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS problems (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            problem TEXT NOT NULL,
            date TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()


# =========================
# PROFILE
# =========================

@app.route("/profile", methods=["POST","GET"])
def profile():

    if request.method == "GET":

        return render_template("profile.html")

    elif request.method == "POST":

        info = request.get_json()

        skills = info["skills"]
        team_size = info["team_size"]
        duration = info["duration"]
        domain = info["domain"]
        difficulty = info["difficulty"]

        print("Skills:", skills)
        print("Team Size:", team_size)
        print("Duration:", duration)
        print("Domain:", domain)
        print("Difficulty:", difficulty)

        return {
            "message": "Profile received"
        }


# =========================
# HOME
# =========================

@app.route("/")
def home():

    return render_template("index.html")


# =========================
# PROBLEMS PAGE
# =========================

@app.route("/problems")
def problems():

    return render_template("problems.html")


# =========================
# ADD PROBLEM
# =========================

@app.route("/api/problems", methods=["POST"])
def add_problem():

    data = request.get_json()

    problem_text = data.get("problem")

    if not problem_text:

        return jsonify({
            "error": "Problem is required"
        }), 400


    date = datetime.now().strftime("%d/%m/%Y")


    conn = sqlite3.connect("project_pilot.db")

    cursor = conn.cursor()


    cursor.execute(
        """
        INSERT INTO problems (problem, date)
        VALUES (?, ?)
        """,
        (problem_text, date)
    )


    problem_id = cursor.lastrowid


    conn.commit()
    conn.close()


    return jsonify({
        "id": problem_id,
        "text": problem_text,
        "date": date,
        "selected": False
    }), 201


# =========================
# GET ALL PROBLEMS
# =========================

@app.route("/api/problems", methods=["GET"])
def get_problems():

    conn = sqlite3.connect("project_pilot.db")

    cursor = conn.cursor()


    cursor.execute(
        """
        SELECT id, problem, date
        FROM problems
        ORDER BY id DESC
        """
    )


    rows = cursor.fetchall()

    conn.close()


    problems_list = []


    for row in rows:

        problems_list.append({

            "id": row[0],
            "text": row[1],
            "date": row[2],
            "selected": False

        })


    return jsonify(problems_list)


# =========================
# ANALYZE
# =========================


@app.route("/api/analyze", methods=["POST"])
def selected_problems_show():

    connection = sqlite3.connect("project_pilot.db")

    cursor = connection.cursor()



    ids = []

    print("🔥 ANALYZE FUNCTION EXECUTED")

    data = request.get_json()["problems"]

    for dict in data:
        ids.append(dict['id'])


    cursor.execute("SELECT problem FROM problems WHERE id = 1" )

    problems = cursor.fetchall()

    print(problems)

    return {
        "message": "Problems received"
    }



@app.route("/analyze")
def analyze():

    return render_template("analyze.html")


# =========================
# OPPORTUNITY
# =========================




# =========================
# OPPORTUNITY
# =========================

@app.route("/opportunity")
def oppurtunity():

    return render_template("opportunity.html")


# =========================
# START APPLICATION
# =========================

if __name__ == "__main__":

    init_db()

    app.run(debug=True)