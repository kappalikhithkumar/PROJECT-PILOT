from groq import Groq
import os
from dotenv import load_dotenv
from groq_models import ProblemAnalysis

load_dotenv()

api_key = os.environ.get("GROQ_API_KEY")

client = Groq(api_key=api_key)


def analyze_problem(problem_text):

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {
                "role": "system",
                "content": """
You are an assistant that analyzes real-world problems reported by students.

Return a JSON object with EXACTLY these field names and structures:

{
    "problem_summary": "Short summary of the problem",
    "affected_users": ["Students"],
    "relevance": "High",
    "impact": "Medium",
    "frequency": "Daily",
    "software_feasibility": "High",
    "project_potential": "High",
    "possible_causes": ["Possible cause"],
    "possible_solutions": ["Possible solution"],
    "project_opportunities": [
        {
            "title": "Project title",
            "description": "Short project description",
            "target_users": ["Students"]
        }
    ]
}

Rules:
- Use every field shown above. Do not omit any field.
- Do not rename fields or combine ratings into another field.
- Ratings must be High, Medium, or Low.
- Frequency must be Daily, Weekly, Monthly, or Occasional.
- All list fields must contain strings, except project_opportunities.
- Return between 0 and 2 project opportunities.
- Do not invent facts.
- Return JSON only, without Markdown.
"""
            },
            {
                "role": "user",
                "content": problem_text
            }
        ],
        response_format={"type": "json_object"}
    )

    ai_response = response.choices[0].message.content

    analysis = ProblemAnalysis.model_validate_json(ai_response)

    return analysis


if __name__ == "__main__":

    sample_problem = """
    Students waste a lot of time waiting in long queues
    at college canteens during lunch breaks.
    """

    result = analyze_problem(sample_problem)

    print(result.model_dump_json(indent=2))