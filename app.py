from flask import Flask, render_template,request,jsonify
from database import save_profile

app = Flask(__name__)

@app.route("/profile",methods = ["POST","GET"])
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

    print("Skills:", skills)
    print("Team Size:", team_size)
    print("Duration:", duration)
    print("Domain:", domain)
    print("Difficulty:", difficulty)

    return {"message": "Profile received"}

@app.route("/")
def home():
    return render_template("index.html")

"""@app.route("/profile")
def profile():
    return render_template("profile.html")"""

@app.route("/problems")
def problems():
    return render_template("problems.html")

@app.route("/analyze")
def analyze():
    return render_template("analyze.html")

@app.route("/opportunity")
def oppurtunity():
    return render_template("opportunity.html")

@app.route("/profile", methods = ["POST"])
def collect_profile():
    profile_data = request.json

    skills = profile_data["skills"]
    team_size = profile_data["team_size"]
    duration = profile_data["duration"]
    domain = profile_data["domain"]
    difficulty = profile_data["difficulty"]

    save_profile(skills, team_size, duration, domain, difficulty)

    return jsonify({
        "message" : "data collected"
    })
if __name__ == "__main__":
    app.run(debug=True)