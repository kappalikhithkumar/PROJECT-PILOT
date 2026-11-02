
import sqlite3
import json
from datetime import datetime
from schemas import create_tables

DATABASE = "project_pilot.db"


def get_connection():
    return sqlite3.connect(DATABASE)


def init_db():

    connection = get_connection()

    create_tables(connection)

    migrate_db(connection)

    connection.close()

    insert_skills()


# adds new columns to existing database safely
def migrate_db(connection):

    cursor = connection.cursor()

    cursor.execute("PRAGMA table_info(problems)")
    columns = [column[1] for column in cursor.fetchall()]

    if "is_analyzed" not in columns:

        cursor.execute("""
            ALTER TABLE problems
            ADD COLUMN is_analyzed INTEGER NOT NULL DEFAULT 0
            CHECK (is_analyzed IN (0, 1))
        """)

    connection.commit()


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
        "IoT": "IoT"
    }

    for skill_name, category in dict_skills.items():

        cursor.execute("""
            INSERT OR IGNORE INTO skills
            (skill_name, category)
            VALUES (?, ?)
        """, (skill_name, category))

    connection.commit()
    connection.close()


# saves profile
def save_profile(skills, team_size, duration, domain, difficulty):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        """
        INSERT INTO profile(team_size, duration, difficulty, domain)
        VALUES(?, ?, ?, ?)
        """,
        (team_size, duration, difficulty, domain)
    )

    profile_id = cursor.lastrowid

    skill_ids = []

    for skill_name in skills:
        cursor.execute(
            "SELECT skill_id FROM skills WHERE skill_name = ?",
            (skill_name,)
        )
        row = cursor.fetchone()[0]
        skill_ids.append(row)

    for skill_id in skill_ids:
        cursor.execute(
            "INSERT INTO profile_skill(profile_id, skill_id) VALUES(?, ?)",
            (profile_id, skill_id)
        )

    connection.commit()
    connection.close()

    return profile_id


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
        SELECT problem_id, problem, date, is_analyzed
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
            "is_analyzed": bool(row[3]),
            "selected": False

        })

    connection.close()

    return problems_list


def delete_problem(problem_id):

    connection = get_connection()
    cursor = connection.cursor()

    # delete its analysis first
    cursor.execute(
        "DELETE FROM problem_analyses WHERE problem_id = ?",
        (problem_id,)
    )

    cursor.execute(
        "DELETE FROM problems WHERE problem_id = ?",
        (problem_id,)
    )

    connection.commit()
    connection.close()


def get_problem_analyze(ids):

    connection = get_connection()
    cursor = connection.cursor()

    problems_list = []

    for problem_id in ids:
        cursor.execute(
            "SELECT problem FROM problems WHERE problem_id = ?",
            (problem_id,)
        )

        row = cursor.fetchone()

        if row:
            problems_list.append(row[0])

    connection.close()

    return problems_list


# save validated AI analysis
def save_problem_analysis(problem_id, analysis_data):

    connection = get_connection()

    try:

        cursor = connection.cursor()

        # check whether the problem exists
        cursor.execute(
            "SELECT problem_id FROM problems WHERE problem_id = ?",
            (problem_id,)
        )

        if cursor.fetchone() is None:
            raise ValueError("Problem not found")

        # convert analysis dictionary into JSON
        analysis_json = json.dumps(
            analysis_data,
            ensure_ascii=False
        )

        created_at = datetime.now().isoformat()

        # save or update analysis
        cursor.execute("""
            INSERT INTO problem_analyses
            (problem_id, analysis_json, created_at)
            VALUES (?, ?, ?)
            ON CONFLICT(problem_id)
            DO UPDATE SET
                analysis_json = excluded.analysis_json,
                created_at = excluded.created_at
        """, (problem_id, analysis_json, created_at))

        # mark problem as analyzed only after saving
        cursor.execute("""
            UPDATE problems
            SET is_analyzed = 1
            WHERE problem_id = ?
        """, (problem_id,))

        connection.commit()

    except Exception:
        connection.rollback()
        raise

    finally:
        connection.close()


# retrieve saved AI analysis
def get_problem_analysis(problem_id):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT analysis_json
        FROM problem_analyses
        WHERE problem_id = ?
    """, (problem_id,))

    row = cursor.fetchone()

    connection.close()

    if row:
        return json.loads(row[0])

    return None


def get_profile(profile_id):

    connection = get_connection()
    cursor = connection.cursor()

    profile_fields = [
        "profile_id", "team_size", "duration",
        "difficulty", "domain", "skills"
    ]

    cursor.execute(
        "SELECT * FROM profile WHERE profile_id = ?",
        (profile_id,)
    )

    data = list(cursor.fetchall()[0])

    cursor.execute(
        "SELECT skill_id FROM profile_skill WHERE profile_id = ?",
        (profile_id,)
    )

    skills = [skill_id[0] for skill_id in cursor.fetchall()]

    data.append(skills)

    connection.close()

    profile = {
        key: value for key, value in zip(profile_fields, data)
    }

    return profile


def delete_profile(profile_id):

    connection = sqlite3.connect(DATABASE)
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM profile WHERE profile_id = ?",
        (profile_id,)
    )

    connection.commit()
    connection.close()


def get_projects(domain):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        """
        SELECT project_id, project_name, difficulty, duration
        FROM projects
        WHERE domain = ?
        """,
        (domain,)
    )

    projects = cursor.fetchall()

    connection.close()

    return projects


def get_skills(projects):

    connection = get_connection()
    cursor = connection.cursor()

    project_ids = [project_id[0] for project_id in projects]

    project_skills = {
        key: [] for key in project_ids
    }

    for project_id in project_ids:

        cursor.execute(
            """
            SELECT project_id, skill_id
            FROM project_skills
            WHERE project_id = ?
            """,
            (project_id,)
        )

        data = cursor.fetchall()

        for i in range(len(data)):
            project_skills[project_id].append(data[i][1])

    connection.close()

    return project_skills


if __name__ == "__main__":
    pass
