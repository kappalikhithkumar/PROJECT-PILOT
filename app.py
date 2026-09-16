from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/profile")
def profile():
    return render_template("profile.html")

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