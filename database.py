import sqlite3

DATABASE = "projects.db"

# Connect to database
connection = sqlite3.connect(DATABASE)
cursor = connection.cursor()


# =========================================================
# 1. PROJECTS TABLE
# =========================================================

cursor.execute("""
CREATE TABLE IF NOT EXISTS projects (
    project_id INTEGER PRIMARY KEY,
    project_name TEXT NOT NULL,
    description TEXT NOT NULL,
    domain TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    duration TEXT NOT NULL,
    team_size INTEGER NOT NULL
)
""")

# If old projects table does not have description column,
# add it directly to the existing table.
cursor.execute("PRAGMA table_info(projects)")
columns = [column[1] for column in cursor.fetchall()]

if "description" not in columns:
    cursor.execute("""
    ALTER TABLE projects
    ADD COLUMN description TEXT
    """)


# Insert 3 projects
projects = [
    (
        1,
        "Student Management System",
        "A system to manage student details, records, and academic information.",
        "Web Development",
        "Intermediate",
        "4 Weeks",
        3
    ),
    (
        2,
        "Online Library Management System",
        "A system to manage books, students, book issues, returns, and library records.",
        "Web Development",
        "Intermediate",
        "4 Weeks",
        3
    ),
    (
        3,
        "Hospital Management System",
        "A system to manage patients, doctors, appointments, and hospital records.",
        "Web Development",
        "Advanced",
        "6 Weeks",
        4
    )
]

cursor.executemany("""
INSERT OR IGNORE INTO projects
(project_id, project_name, description, domain, difficulty, duration, team_size)
VALUES (?, ?, ?, ?, ?, ?, ?)
""", projects)


# Update existing projects
for project in projects:
    cursor.execute("""
    UPDATE projects
    SET
        project_name = ?,
        description = ?,
        domain = ?,
        difficulty = ?,
        duration = ?,
        team_size = ?
    WHERE project_id = ?
    """, (
        project[1],
        project[2],
        project[3],
        project[4],
        project[5],
        project[6],
        project[0]
    ))

connection.commit()


# =========================================================
# 2. SKILLS TABLE
# =========================================================

cursor.execute("""
CREATE TABLE IF NOT EXISTS skills (
    skill_id INTEGER PRIMARY KEY,
    skill_name TEXT NOT NULL UNIQUE
)
""")

skills = [
    (1, "Python"),
    (2, "HTML"),
    (3, "SQL")
]

cursor.executemany("""
INSERT OR IGNORE INTO skills
(skill_id, skill_name)
VALUES (?, ?)
""", skills)

connection.commit()


# =========================================================
# 3. PROJECT-SKILLS MAPPING TABLE
# =========================================================

cursor.execute("""
CREATE TABLE IF NOT EXISTS project_skills (
    project_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,

    PRIMARY KEY (project_id, skill_id),

    FOREIGN KEY (project_id)
        REFERENCES projects(project_id),

    FOREIGN KEY (skill_id)
        REFERENCES skills(skill_id)
)
""")

project_skills = [
    (1, 1),
    (1, 2),
    (1, 3),

    (2, 1),
    (2, 2),
    (2, 3),

    (3, 1),
    (3, 2),
    (3, 3)
]

cursor.executemany("""
INSERT OR IGNORE INTO project_skills
(project_id, skill_id)
VALUES (?, ?)
""", project_skills)

connection.commit()


# =========================================================
# 4. DISPLAY SKILLS TABLE
# =========================================================

cursor.execute("""
SELECT skill_id, skill_name
FROM skills
ORDER BY skill_id
""")

skill_rows = cursor.fetchall()

print("\nSKILLS TABLE")
print("-" * 40)
print(f"{'ID':<5}{'SKILL NAME':<25}")
print("-" * 40)

for row in skill_rows:
    print(f"{row[0]:<5}{row[1]:<25}")

print("-" * 40)


# =========================================================
# 5. DISPLAY PROJECTS TABLE
# =========================================================

from textwrap import wrap

cursor.execute("""
SELECT
    project_id,
    project_name,
    description,
    domain,
    difficulty,
    duration,
    team_size
FROM projects
ORDER BY project_id
""")

rows = cursor.fetchall()

print("\nPROJECTS TABLE")
print("=" * 150)

print(
    f"{'ID':<5}"
    f"{'PROJECT NAME':<30}"
    f"{'DESCRIPTION':<45}"
    f"{'DOMAIN':<18}"
    f"{'DIFFICULTY':<15}"
    f"{'DURATION':<12}"
    f"{'TEAM SIZE':<10}"
)

print("-" * 150)

for row in rows:

    project_id = row[0]
    project_name = row[1]
    description = row[2]
    domain = row[3]
    difficulty = row[4]
    duration = row[5]
    team_size = row[6]

    # Description will stay inside the DESCRIPTION column
    description_lines = wrap(description, width=43)

    for i, line in enumerate(description_lines):

        if i == 0:
            print(
                f"{project_id:<5}"
                f"{project_name:<30}"
                f"{line:<45}"
                f"{domain:<18}"
                f"{difficulty:<15}"
                f"{duration:<12}"
                f"{team_size:<10}"
            )

        else:
            print(
                f"{'':<5}"
                f"{'':<30}"
                f"{line:<45}"
                f"{'':<18}"
                f"{'':<15}"
                f"{'':<12}"
                f"{'':<10}"
            )

    print("-" * 150)


# ================================================
# 6. DISPLAY PROJECT-SKILLS TABLE
# =========================================================

cursor.execute("""
SELECT
    ps.project_id,
    p.project_name,
    ps.skill_id,
    s.skill_name
FROM project_skills ps
JOIN projects p
    ON ps.project_id = p.project_id
JOIN skills s
    ON ps.skill_id = s.skill_id
ORDER BY ps.project_id, ps.skill_id
""")

mapping_rows = cursor.fetchall()

print("\nPROJECT-SKILLS TABLE")
print("-" * 90)

print(
    f"{'PROJECT ID':<12}"
    f"{'PROJECT NAME':<35}"
    f"{'SKILL ID':<10}"
    f"{'SKILL NAME':<20}"
)

print("-" * 90)

for row in mapping_rows:
    print(
        f"{row[0]:<12}"
        f"{row[1]:<35}"
        f"{row[2]:<10}"
        f"{row[3]:<20}"
    )

print("-" * 90)

connection.close()