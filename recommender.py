import database as db


def recommend(profile_id):
    profile = db.get_profile(profile_id)

    domain = profile["domain"]
    profile_skills = profile["skills"]
    projects = db.get_projects(domain)


    print("profile skills: ",profile_skills)

    project_skills = db.get_skills(projects)

    print(f"projects skill of projects related to {domain}: {project_skills}")

    skill_match(profile_skills, project_skills)



def skill_match(profile_skills, project_skills):
    percentages = {}

    for project_id, skills in project_skills.items():
        count = 0

        for profile_skill in profile_skills:
            if profile_skill in skills:
                count += 1


            if skills:
                percentage = count/len(skills) * 100
            else:
                percentage = 0
                
            percentages[project_id] = percentage

    print(percentages)

recommend(1)