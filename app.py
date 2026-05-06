from flask import Flask, render_template

app = Flask(__name__)

# Home Page
@app.route("/")
def home():
    return render_template("index.html")

# Main Pages
@app.route("/disasters")
def disasters():
    return render_template("disasters.html")

@app.route("/natural")
def natural():
    return render_template("natdisasters.html")

@app.route("/manmade")
def manmade():
    return render_template("manmade.html")

@app.route("/games")
def games():
    return render_template("games.html")

@app.route("/quiz")
def quiz():
    return render_template("quiz.html")

# Game Pages
@app.route("/memory")
def memory():
    return render_template("memory.html")

@app.route("/drag")
def drag():
    return render_template("drag.html")

@app.route("/modhero")
def modhero():
    return render_template("modhero.html")


if __name__ == "__main__":
    app.run(debug=True)