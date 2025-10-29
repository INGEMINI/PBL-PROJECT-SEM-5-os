from flask import Flask, request, jsonify
from flask_cors import CORS





app = Flask(__name__)
CORS(app)  # This allows all origins (for development only)

# Allowed resource names
VALID_RESOURCES = {"pen", "paper", "qpaper"}

# Hard‐coded teacher rounds: each tuple is (item1, item2)
TEACHER_ROUNDS = [
    ("pen", "paper"),
    ("paper", "qpaper"),
    ("pen", "qpaper"),
]

@app.route("/run_exam_scene", methods=["POST"])
def run_exam_scene():
    """
    Expects JSON of the form:
      {
        "student0": "pen" | "paper" | "qpaper",
        "student1": "pen" | "paper" | "qpaper",
        "student2": "pen" | "paper" | "qpaper"
      }
    Returns a JSON response:
      {
        "rounds": [
          { "table": ["pen","paper"], "winner": 2 },
          { "table": ["paper","qpaper"], "winner": 0 },
          { "table": ["pen","qpaper"], "winner": 1 }
        ]
      }
    or a 400 with { "error": "..." } if input is invalid.
    """
    data = request.get_json(force=True)

    # 1. Validate that keys exist
    for key in ("student0", "student1", "student2"):
        if key not in data:
            return jsonify({"error": f"Missing field '{key}'"}), 400

    s0 = data["student0"]
    s1 = data["student1"]
    s2 = data["student2"]

    # 2. Validate that each is one of the allowed resources
    if s0 not in VALID_RESOURCES or s1 not in VALID_RESOURCES or s2 not in VALID_RESOURCES:
        return jsonify({"error": "Each student must pick one of 'pen', 'paper', or 'qpaper'."}), 400

    # 3. Check for duplicates
    if len({s0, s1, s2}) < 3:
        return jsonify({"error": "Two (or more) students cannot hold the same resource."}), 400

    # 4. Build a map from resource -> student index
    resource_to_student = {
        s0: 0,
        s1: 1,
        s2: 2
    }

    # 5. For each teacher round, find the missing resource,
    #    look up which student has it, and record that.
    rounds_output = []
    all_resources = ["pen", "paper", "qpaper"]

    for (a, b) in TEACHER_ROUNDS:
        # Determine missing resource
        missing = next(r for r in all_resources if r not in (a, b))
        winner = resource_to_student.get(missing)
        # (In well‐formed input, winner will always be non‐None.)
        rounds_output.append({
            "table": [a, b],
            "winner": winner
        })

    return jsonify({"rounds": rounds_output}), 200

if __name__ == "__main__":
    # Run on http://localhost:5000 by default
    app.run(debug=True,port=5001)
