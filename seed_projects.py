import sqlite3

DATABASE = "project_pilot.db"
connection = sqlite3.connect(DATABASE)
cursor = connection.cursor()


projects = [
    (
        1,
        "Digital Notice Board",
        """This system provides an online platform for users to submit and track complaints. 
        Users can describe their problem and select the appropriate category. 
        Administrators can assign complaints to responsible staff members. 
        The user can check whether a complaint is pending, processing or completed. 
        The system improves communication and helps organizations handle complaints systematically.""",
        "Computer Science / Software",
        "Moderate",
        "4 Weeks",
        ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL']
    ),
    (
        2,
        "Library Management System",
        """The Library Management System manages books and library users digitally. 
        Librarians can add, update and remove book information. 
        Students can search for available books and view their borrowing history. 
        The system records issue and return dates and can calculate applicable fines. 
        It reduces manual record keeping and makes library operations easier.""",
        "Computer Science / Software",
        "Medium",
        "4 Weeks",
        ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL']
    ),
    (
        3,
        "Hostel Management System",
        """The Hostel Management System is designed to manage hostel activities digitally.
         It maintains student information, room allocation, fees and complaints. 
         Wardens can check room availability and manage hostel records. 
         Students can submit complaints and view important hostel information. 
         The system makes hostel administration more organized.""",
        "Computer Science / Software",
        "Medium",
        "4 Weeks",
        ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL']
    )
]

for project in projects:
    cursor.execute("INSERT OR IGNORE INTO projects VALUES(?,?,?,?,?,?)", project[:6])




for project in projects:
    for skill in project[6]:
        cursor.execute("SELECT skill_id FROM skills WHERE skill_name = ?", (skill,))
        row = cursor.fetchone()
        if row:
            skill_id = row[0]
            cursor.execute("INSERT OR IGNORE INTO project_skills VALUES(?,?)",(project[0], skill_id))

connection.commit()

connection.close()