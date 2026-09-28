import sqlite3
from datetime import datetime

DATABASE = "project_pilot.db"


def get_connection():
    return sqlite3.connect(DATABASE)

def init_db():

    connection = get_connection()
    cursor = connection.cursor()

    # creates profile table
    cursor.execute(
        """
        CREATE TABLE IF NOT EXISTS profile (
            profile_id  INTEGER PRIMARY KEY,
            team_size TEXT,
            duration TEXT,
            difficulty TEXT,
            domain TEXT
        )
        """
    )

    # creates skills table
    cursor.execute(
        """
            CREATE TABLE IF NOT EXISTS skills(
            skill_id INTEGER PRIMARY KEY,
            skill_name TEXT UNIQUE,
            category TEXT
            )
        """
    )

    insert_skills()


    cursor.execute("""
            CREATE TABLE IF NOT EXISTS problems (
                problem_id INTEGER PRIMARY KEY,
                problem TEXT NOT NULL,
                date TEXT NOT NULL
            )
        """)

    # creates profile - skill table
    cursor.execute(
        """
            CREATE TABLE IF NOT EXISTS profile_skill(
            profile_id INTEGER,
            skill_id INTEGER,
            PRIMARY KEY(profile_id, skill_id),
            FOREIGN KEY (profile_id) REFERENCES profile(profile_id),
            FOREIGN KEY (skill_id) REFERENCES skills(skill_id)
            )
        """
    )

    connection.commit()
    connection.close()


def insert_skills():

    connection = get_connection()
    cursor = connection.cursor()

    dict_skills = {
        "Python": "Programming",
        "Java": "Programming",
        "C/C++": "Programming",
        "JavaScript": "Programming",
        "HTML/CSS": "Web",
        "Flask": "Web",
        "React": "Web",
        "SQLite": "Database",
        "MySQL": "Database",
        "MongoDB": "Database",
        "Machine Learning": "AI/ML",
        "Deep Learning": "AI/ML",
        "NLP": "AI/ML",
        "Computer Vision": "AI/ML",
        "Generative AI": "AI/ML",
        "Arduino": "IoT",
        "IoT": "IoT",
    }

    for skill_name in dict_skills:
        cursor.execute(
            """
            INSERT OR IGNORE INTO 
            skills(skill_name, category) 
            VALUES(?, ?)
            """,
            (skill_name, dict_skills[skill_name])
        )

# saves profile
def save_profile(skills, team_size, duration, domain, difficulty):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        """
            INSERT INTO profile(team_size, duration, difficulty, domain)
            VALUES(?, ?, ?, ?)
        """
        , (team_size, duration, difficulty, domain)
    )

    profile_id = cursor.lastrowid

    skill_ids = []

    for skill_name in skills:
        cursor.execute("SELECT skill_id FROM skills WHERE skill_name = ?", (skill_name,))
        row = cursor.fetchone()[0]
        skill_ids.append(row)

    for skill_id in skill_ids:
        cursor.execute("INSERT INTO profile_skill(profile_id, skill_id) VALUES(?, ?)", (profile_id, skill_id))

    connection.commit()
    connection.close()

# save problem to database
def save_problem(problem_text):
    connection = get_connection()
    cursor = connection.cursor()

    date = datetime.now().strftime("%d/%m/%Y")

    cursor.execute(
        """
        INSERT INTO problems (problem, date)
        VALUES (?, ?)
        """,
        (problem_text, date)
    )

    problem_id = cursor.lastrowid

    connection.commit()
    connection.close()

    return problem_id, date

def get_problems():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        """
        SELECT problem_id, problem, date
        FROM problems
        ORDER BY problem_id DESC
        """
    )

    rows = cursor.fetchall()

    problems_list = []

    for row in rows:
        problems_list.append({

            "id": row[0],
            "text": row[1],
            "date": row[2],
            "selected": False

        })

    return problems_list

def delete_problem(problem_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("DELETE FROM problems WHERE problem_id = ?", (problem_id,))
    connection.commit()
    connection.close()

def get_problem_analyze(ids):
    connection = get_connection()
    cursor = connection.cursor()

    problems_list = []
    for problem_id in ids:
        cursor.execute("SELECT problem from problems WHERE problem_id = ?", (problem_id,))
        row = cursor.fetchone()
        if row:
            problems_list.append(row[0])

    connection.close()

    return problems_list