from flask import Flask, render_template, request, jsonify
import database as db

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



@app.route("/profile", methods=["POST","GET"])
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

        db.save_profile(skills, team_size, duration, domain, difficulty)
        
        return {
            "message": "Profile received"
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
                "id" : problem_id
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
    ids = request.get_json()["problem_ids"]

    problems_list = db.get_problem_analyze(ids)

    return {
        "message": "Problems received",
        "problems": problems_list
    }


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