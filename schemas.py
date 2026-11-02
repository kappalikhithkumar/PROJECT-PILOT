
def create_tables(connection):

    cursor = connection.cursor()

    # ---------------- PROFILE ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS profile (
            profile_id INTEGER PRIMARY KEY,
            team_size TEXT,
            duration TEXT,
            difficulty TEXT,
            domain TEXT
        )
    """)


    # ---------------- SKILLS ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS skills (
            skill_id INTEGER PRIMARY KEY,
            skill_name TEXT UNIQUE,
            category TEXT
        )
    """)


    # ---------------- PROFILE SKILL ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS profile_skill (
            profile_id INTEGER,
            skill_id INTEGER,

            PRIMARY KEY(profile_id, skill_id),

            FOREIGN KEY(profile_id)
                REFERENCES profile(profile_id),

            FOREIGN KEY(skill_id)
                REFERENCES skills(skill_id)
        )
    """)


    # ---------------- PROBLEMS ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS problems (
            problem_id INTEGER PRIMARY KEY,
            problem TEXT NOT NULL,
            date TEXT NOT NULL,
            is_analyzed INTEGER NOT NULL DEFAULT 0
                CHECK (is_analyzed IN (0, 1))
        )
    """)


    # ---------------- PROBLEM ANALYSES ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS problem_analyses (
            analysis_id INTEGER PRIMARY KEY,
            problem_id INTEGER NOT NULL UNIQUE,
            analysis_json TEXT NOT NULL,
            created_at TEXT NOT NULL,

            FOREIGN KEY(problem_id)
                REFERENCES problems(problem_id)
        )
    """)


    # ---------------- PROJECTS ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS projects (
            project_id INTEGER PRIMARY KEY,
            project_name TEXT NOT NULL,
            description TEXT NOT NULL,
            domain TEXT NOT NULL,
            difficulty TEXT NOT NULL,
            duration TEXT NOT NULL
        )
    """)


    # ---------------- PROJECT SKILLS ----------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS project_skills (
            project_id INTEGER NOT NULL,
            skill_id INTEGER NOT NULL,

            PRIMARY KEY(project_id, skill_id),

            FOREIGN KEY(project_id)
                REFERENCES projects(project_id),

            FOREIGN KEY(skill_id)
                REFERENCES skills(skill_id)
        )
    """)


    connection.commit()
