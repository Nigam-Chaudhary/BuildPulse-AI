from flask import Flask, request, jsonify
from flask_cors import CORS
from analyzer import analyze_build

app = Flask(__name__)
CORS(app)

@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files.get("file")
    text = file.read().decode()

    result = analyze_build(text)
    return jsonify(result)

app.run(debug=True)