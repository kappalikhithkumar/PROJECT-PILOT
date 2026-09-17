import sqlite3

def main():
    connection = sqlite3.connect("sample.db")
    cursor = connection.cursor()

    cursor.execute("""CREATE TABLE IF NOT EXISTS skill(
                    skill_id INTEGER PRIMARY KEY,
                    skill_name TEXT UNIQUE,
                    category TEXT
                    )""")

    connection.commit()

    skills = {
                'Python':'Programming', 
                'Java':'Programming', 
                'C/C++':'Programming', 
                'JavaScript':'Programming', 
                'HTML/CSS':'Web', 
                'Flask':'Web', 
                'React':'Web',
                'SQLite':'Database', 
                'MySQL':'Database', 
                'MongoDB':'Database',
                'Machine Learning':'AI/ML', 
                'Deep Learning':'AI/ML', 
                'NLP':'AI/ML', 
                'Computer Vision':'AI/ML', 
                'Generative AI':'AI/ML',
                'Arduino':'IoT', 
                'IoT':'IoT'
            }


    for skill in skills:
        cursor.execute("INSERT OR IGNORE INTO skill(skill_name, category) VALUES(?,?)",(skill,skills[skill]))

    connection.commit()




    connection.close()


def save_profile(skills, team_size, duration, domain, difficulty):
    connection = sqlite3.connect("sample.db")
    cursor = connection.cursor()

    skill_ids = []

    cursor.execute("""CREATE TABLE IF NOT EXISTS profile(
                    user_id INTEGER PRIMARY KEY,
                    team_size TEXT,
                    duration INTEGER,
                    domain TEXT,
                    difficulty TEXT)""")

    connection.commit()

    

    cursor.execute("INSERT INTO profile(team_size, duration, domain, difficulty) VALUES(?, ?, ?, ?)",(team_size, duration, domain, difficulty))
    user_id = cursor.lastrowid
    connection.commit()

    cursor.execute("""CREATE TABLE IF NOT EXISTS user_skill(
                    user_id INTEGER,
                    skill_id INTEGER,
                    PRIMARY KEY(user_id, skill_id),
                    FOREIGN KEY (user_id)
                    REFERENCES profile(user_id),
                    FOREIGN KEY (skill_id)
                    REFERENCES skill(skill_id)
                    )""")

    connection.commit()

    for skill in skills:
        cursor.execute("SELECT skill_id FROM skill WHERE skill_name==?",(skill,))
        skill_id = cursor.fetchone()[0]
        skill_ids.append(skill_id)

    for skill_id in skill_ids:
        cursor.execute("INSERT INTO user_skill(user_id, skill_id) VALUES(?, ?)",(user_id, skill_id))

    connection.commit()
    

    connection.close()


if __name__ == "__main__":
    main()