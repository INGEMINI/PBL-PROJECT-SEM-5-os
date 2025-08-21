from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/run_library_scene", methods=["POST"])
def run_library_scene():
    """
    POST JSON: { "visitors": [0, 1, 1, 0] }
    0 = teacher, 1 = student
    Custom logic: After 3 teachers, a student gets priority boost.
    """
    data = request.get_json(force=True)
    visitors = data.get("visitors")

    if not visitors or not isinstance(visitors, list) or not all(v in (0, 1) for v in visitors):
        return jsonify({ "error": "Invalid visitor list. Use 0 for teacher, 1 for student." }), 400

    n = len(visitors)
    persons = list(range(1, n + 1))
    burst_times = [1] * n
    priorities = []

    teacher_count = 0
    student_priority_adjusted = False

    for v in visitors:
        if v == 0:  # Teacher
            teacher_count += 1
            if student_priority_adjusted:
                priorities.append(1)  # Normal teacher priority
                student_priority_adjusted = False
            else:
                priorities.append(0)
        elif v == 1:
            if teacher_count >= 3:
                teacher_count = 0
                student_priority_adjusted = True
                priorities.append(-1)  # Give boosted priority to student
            else:
                priorities.append(1)

    # Sort by priority (lower number = higher priority)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if priorities[j] < priorities[min_idx]:
                min_idx = j
        priorities[i], priorities[min_idx] = priorities[min_idx], priorities[i]
        burst_times[i], burst_times[min_idx] = burst_times[min_idx], burst_times[i]
        persons[i], persons[min_idx] = persons[min_idx], persons[i]

    # Calculate waiting and turnaround times
    waiting = [0] * n
    turnaround = [0] * n
    for i in range(1, n):
        waiting[i] = waiting[i - 1] + burst_times[i - 1]
    for i in range(n):
        turnaround[i] = waiting[i] + burst_times[i]

    # Prepare results
    results = []
    for i in range(n):
        person_type = "Teacher" if priorities[i] >= 0 and visitors[persons[i]-1] == 0 else "Student"
        results.append({
            "id": persons[i],
            "type": person_type,
            "waiting": waiting[i],
            "turnaround": turnaround[i]
        })

    return jsonify({ "results": results }), 200

if __name__ == "__main__":
    app.run(debug=True)
