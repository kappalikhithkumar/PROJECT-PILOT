from pydantic import ValidationError
from groq_models import ProblemAnalysis

# Test 1: Valid analysis
valid_data = {
    "problem_summary": "Students waste time waiting in canteen queues.",
    "affected_users": ["Students", "Canteen staff"],
    "relevance": "High",
    "impact": "Medium",
    "frequency": "Daily",
    "software_feasibility": "High",
    "project_potential": "High",
    "possible_causes": ["Manual ordering", "Limited counters"],
    "possible_solutions": ["Digital ordering system"],
    "project_opportunities": [
        {
            "title": "Smart Canteen",
            "description": "A system for placing orders digitally.",
            "target_users": ["Students"]
        }
    ]
}

try:
    analysis = ProblemAnalysis(**valid_data)
    print("TEST 1 PASSED: Valid analysis accepted.")
except ValidationError as error:
    print("TEST 1 FAILED:")
    print(error)


# Test 2: Invalid rating
invalid_data = {
    **valid_data,
    "relevance": "Very High"
}

try:
    ProblemAnalysis(**invalid_data)
    print("TEST 2 FAILED: Invalid rating was accepted.")
except ValidationError:
    print("TEST 2 PASSED: Invalid rating rejected.")


# Test 3: More than 2 project opportunities
too_many_data = {
    **valid_data,
    "project_opportunities": valid_data["project_opportunities"] * 3
}

try:
    ProblemAnalysis(**too_many_data)
    print("TEST 3 FAILED: More than 2 opportunities were accepted.")
except ValidationError:
    print("TEST 3 PASSED: More than 2 opportunities rejected.")