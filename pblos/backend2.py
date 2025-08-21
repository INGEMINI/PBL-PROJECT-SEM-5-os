from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from React frontend

@app.route("/run_library_scene", methods=["POST"])
def run_library_scene():
    """
    Expects JSON:
      { "visitors": [0, 1, 1, 0] }  # 0 = teacher, 1 = student
    Returns:
      {
        "results": [
          { "id": 1, "type": "Teacher", "waiting": 0, "turnaround": 1 },
          ...
        ]
      }
    """
    data = request.get_json(force=True)
    visitors = data.get("visitors")

    if not visitors or not isinstance(visitors, list) or not all(v in (0, 1) for v in visitors):
        return jsonify({ "error": "Invalid visitor list. Use 0 for teacher, 1 for student." }), 400

    n = len(visitors)
    persons = list(range(1, n+1))
    burst_times = [1] * n
    priorities = visitors.copy()  # 0 = higher priority (teacher)

    # Sort by priority (teachers first), then by arrival order
    for i in range(n):
        min_idx = i
        for j in range(i+1, n):
            if priorities[j] < priorities[min_idx]:
                min_idx = j
        # Swap all
        priorities[i], priorities[min_idx] = priorities[min_idx], priorities[i]
        burst_times[i], burst_times[min_idx] = burst_times[min_idx], burst_times[i]
        persons[i], persons[min_idx] = persons[min_idx], persons[i]

    # Calculate times
    waiting = [0] * n
    turnaround = [0] * n
    for i in range(1, n):
        waiting[i] = waiting[i-1] + burst_times[i-1]
    for i in range(n):
        turnaround[i] = waiting[i] + burst_times[i]

    # Format response
    results = []
    for i in range(n):
        results.append({
            "id": persons[i],
            "type": "Teacher" if priorities[i] == 0 else "Student",
            "waiting": waiting[i],
            "turnaround": turnaround[i]
        })

    return jsonify({ "results": results }), 200

if __name__ == "__main__":
    app.run(debug=True)
