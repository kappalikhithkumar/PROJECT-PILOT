
from flask import Flask, render_template, request, jsonify
import database as db
from groq_main import analyze_problem

# flask app creation
app = Flask(__name__)

# home page
@app.route("/")
def home():
    return render_template("index.html")

# problems page
@app.route("/problems")
def problems():
    return render_template("problems.html")


@app.route("/profile", methods=["POST", "GET"])
def profile():

    if request.method == "GET":
        return render_template("profile.html")

    elif request.method == "POST":

        info = request.get_json()

        skills = info["skills"]
        team_size = info["team_size"]
        duration = info["duration"]
        domain = info["domain"]
        difficulty = info["difficulty"]

        profile_id = db.save_profile(
            skills, team_size, duration, domain, difficulty
        )

        return {
            "message": "Profile received",
            "profile_id": profile_id
        }

    return None


# add, select, delete problems
@app.route("/api/problems", methods=["POST", "GET", "DELETE"])
def manage_problems():

    try:

        if request.method == "POST":

            data = request.get_json()

            problem_text = data.get("problem")

            if not problem_text:

                return jsonify({
                    "error": "Problem is required"
                }), 400

            problem_id, date = db.save_problem(problem_text)

            return jsonify({
                "id": problem_id,
                "text": problem_text,
                "date": date,
                "is_analyzed": False,
                "selected": False
            }), 201

        elif request.method == "GET":

            problems_list = db.get_problems()
            return jsonify(problems_list)

        elif request.method == "DELETE":

            data = request.get_json()
            problem_id = data['id']

            db.delete_problem(problem_id)

            return jsonify({
                "id": problem_id
            })

    except Exception as error:

        print("Error in problems API:", error)

        return jsonify({
            "error": "Something went wrong"
        }), 500


# =========================
# ANALYZE
# =========================

@app.route("/api/analyze", methods=["POST"])
def analyze_problems():

    try:

        data = request.get_json()

        if not data or not isinstance(data.get("problem_ids"), list):
            return jsonify({
                "error": "Problem IDs are required"
            }), 400

        ids = data["problem_ids"]

        if not ids or len(ids) > 3:
            return jsonify({
                "error": "Select between 1 and 3 problems"
            }), 400

        results = []

        for problem_id in ids:

            # get problem text
            problems_list = db.get_problem_analyze([problem_id])

            if not problems_list:
                results.append({
                    "problem_id": problem_id,
                    "error": "Problem not found"
                })
                continue

            problem_text = problems_list[0]

            try:

                # call Groq and validate using Pydantic
                analysis = analyze_problem(problem_text)

                # convert Pydantic model into dictionary
                analysis_data = analysis.model_dump(mode="json")

                # save analysis and update status
                db.save_problem_analysis(
                    problem_id,
                    analysis_data
                )

                results.append({
                    "problem_id": problem_id,
                    "problem": problem_text,
                    "analysis": analysis_data
                })

            except Exception as error:

                print(
                    f"Analysis failed for problem {problem_id}:",
                    error
                )

                results.append({
                    "problem_id": problem_id,
                    "error": "Analysis failed"
                })

        return jsonify({
            "message": "Analysis process completed",
            "results": results
        })

    except Exception as error:

        print("Error in analyze API:", error)

        return jsonify({
            "error": "Something went wrong"
        }), 500


@app.route("/analyze")
def analyze():
    return render_template("analyze.html")


# opportunity
@app.route("/opportunity")
def opportunity():

    return render_template("opportunity.html")


# start application
if __name__ == "__main__":

    db.init_db()

    app.run(debug=True, port=2249)
