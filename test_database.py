import database as db

problems = db.get_problems()

problem_id = problems[0]["id"]

sample_analysis = {
    "problem_summary": "Students wait in long canteen queues.",
    "affected_users": ["Students"],
    "relevance": "High",
    "impact": "Medium",
    "frequency": "Daily",
    "software_feasibility": "High",
    "project_potential": "High",
    "possible_causes": ["Limited serving counters"],
    "possible_solutions": ["Digital ordering system"],
    "project_opportunities": [
        {
            "title": "Smart Canteen",
            "description": "An app for digital food ordering.",
            "target_users": ["Students"]
        }
    ]
}

db.save_problem_analysis(problem_id, sample_analysis)

print("Saved analysis:")
print(db.get_problem_analysis(problem_id))

print("\nUpdated problem status:")
print(db.get_problems())