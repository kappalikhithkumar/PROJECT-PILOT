import os

from dotenv import load_dotenv
from google import genai

from gemini_models import AnalysisResult


# ============================================
# LOAD API KEY
# ============================================

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")


# ============================================
# CREATE GEMINI CLIENT
# ============================================

client = genai.Client(api_key=API_KEY)


# ============================================
# ANALYZE PROBLEMS
# ============================================

def analyze_problems(problems):

    prompt = f"""
You are the AI analysis engine for PROJECT PILOT.

PROJECT PILOT follows this principle:

"Don't start with a product. Start with a problem."

The user has logged real-world problems they have noticed.

Your job is NOT to blindly generate project ideas.

First understand and evaluate each problem.

Then determine whether it has meaningful potential
for a software-based project.

For each problem, analyze:

1. Relevance
2. Frequency
3. Impact
4. Affected users
5. Software feasibility
6. Overall project potential

For each problem:

- Summarize the actual problem clearly.
- Identify the people affected by it.
- Determine its relevance.
- Determine how frequently it occurs.
- Determine its impact.
- Determine whether software could realistically help.
- Determine its overall project potential.
- Identify possible causes.
- Identify possible solutions.

Only after this analysis should you consider
project opportunities.

PROJECT OPPORTUNITY RULES:

- Generate project opportunities only when the problem
  has reasonable potential for a software solution.
- A problem may produce ZERO, ONE, or TWO project opportunities.
- Do not force a project idea when the problem is unsuitable.
- Project opportunities must directly address the problem.
- Do not generate unrelated generic projects.
- Focus on software projects suitable for CSE students.
- Keep projects realistic for student development.
- Required skills and technologies should be relevant.
- Estimated development time should be realistic.

Use these exact categorical values:

Relevance:
High / Medium / Low

Frequency:
Daily / Weekly / Monthly / Occasional

Impact:
High / Medium / Low

Software Feasibility:
High / Medium / Low

Project Potential:
High / Medium / Low

The input problems are:

{problems}

Return the analysis according to the AnalysisResult structure.
"""


    # ========================================
    # CALL GEMINI
    # ========================================

    interaction = client.interactions.create(

        model="gemini-3.5-flash-lite",

        input=prompt,

        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": AnalysisResult.model_json_schema()
        }
    )


    # ========================================
    # CONVERT JSON → PYDANTIC OBJECT
    # ========================================

    result = AnalysisResult.model_validate_json(
        interaction.output_text
    )

    return result


# ============================================
# TEST
# ============================================

if __name__ == "__main__":

    test_problems = [
        "askfhjasdfkjhasdf"
    ]


    result = analyze_problems(test_problems)


    print("\n")
    print("=" * 60)
    print("PROJECT PILOT - GEMINI ANALYSIS")
    print("=" * 60)


    for index, analysis in enumerate(
        result.analyses,
        start=1
    ):

        print(f"\nPROBLEM {index}")
        print("-" * 60)


        print("\nProblem Summary:")
        print(analysis.problem_summary)


        print("\nAffected Users:")
        print(analysis.affected_users)


        print("\nRelevance:")
        print(analysis.relevance)


        print("\nFrequency:")
        print(analysis.frequency)


        print("\nImpact:")
        print(analysis.impact)


        print("\nSoftware Feasibility:")
        print(analysis.software_feasibility)


        print("\nProject Potential:")
        print(analysis.project_potential)


        print("\nPossible Causes:")

        for cause in analysis.possible_causes:
            print("-", cause)


        print("\nPossible Solutions:")

        for solution in analysis.possible_solutions:
            print("-", solution)


        print("\nProject Opportunities:")


        if not analysis.project_opportunities:

            print(
                "No suitable project opportunity found."
            )


        else:

            for i, project in enumerate(
                analysis.project_opportunities,
                start=1
            ):

                print(f"\n  PROJECT {i}")

                print(
                    f"  Title: {project.title}"
                )

                print(
                    f"  Description: {project.description}"
                )

                print(
                    f"  Target Users: {project.target_users}"
                )

                print(
                    f"  Required Skills: {project.required_skills}"
                )

                print(
                    f"  Technologies: {project.technologies}"
                )

                print(
                    f"  Difficulty: {project.difficulty}"
                )

                print(
                    f"  Estimated Time: {project.estimated_time}"
                )


                print("\n  Core Features:")

                for feature in project.core_features:
                    print("  -", feature)


                print("\n  Requirements:")

                for requirement in project.requirements:
                    print("  -", requirement)


                print(
                    "\n  Real-World Usefulness:",
                    project.real_world_usefulness
                )


                print(
                    "\n  Expected Impact:",
                    project.expected_impact
                )


    print("\n")
    print("=" * 60)
    print("ANALYSIS COMPLETE")
    print("=" * 60)