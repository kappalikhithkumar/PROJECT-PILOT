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

    save_profile(skills, team_size, duration, domain, difficulty)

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


if __name__ == "__main__":
    app.run(debug=True)