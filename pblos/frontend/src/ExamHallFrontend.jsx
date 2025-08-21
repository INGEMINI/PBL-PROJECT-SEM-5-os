// src/ExamHallFrontend.jsx
import React, { useState } from "react";
import RoundViz from "./RoundViz";

export default function ExamHallFrontend() {
  // 1. State for each student's chosen resource (pen|paper|qpaper)
  const [student0, setStudent0] = useState("");
  const [student1, setStudent1] = useState("");
  const [student2, setStudent2] = useState("");

  // 2. States for managing backend response
  const [error, setError] = useState(null);
  const [rounds, setRounds] = useState(null);
  const [loading, setLoading] = useState(false);

  // 3. Submit → call backend
  const handleSubmit = async () => {
    setError(null);
    setRounds(null);

    if (!student0 || !student1 || !student2) {
      setError("All three students must choose a resource.");
      return;
    }

    setLoading(true);

    try {
      const resp = await fetch("http://localhost:5001/run_exam_scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student0, student1, student2 }),
      });

      if (!resp.ok) {
        const errorData = await resp.json();
        setError(errorData.error || "Server returned an error.");
        setLoading(false);
        return;
      }

      const data = await resp.json();
      console.log("Response:", data);
      setRounds(data.rounds);
    } catch (e) {
      setError("Could not reach the backend. Is it running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  // 4. Helper to render a dropdown for a given student
  const renderDropdown = (label, value, setter) => (
    <div className="flex items-center space-x-4">
      <label className="w-24 font-medium">{label}:</label>
      <select
        value={value}
        onChange={(e) => setter(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="">-- choose --</option>
        <option value="pen">✏️ Pen</option>
        <option value="paper">📄 Paper</option>
        <option value="qpaper">❓ QPaper</option>
      </select>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-center">
        Exam Hall Simulator
      </h1>

      {/* 1) Three dropdowns */}
      <div className="space-y-4">
        {renderDropdown("Student 1", student0, setStudent0)}
        {renderDropdown("Student 2", student1, setStudent1)}
        {renderDropdown("Student 3", student2, setStudent2)}
      </div>

      {/* 2) Submit button */}
      <div className="text-center">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`px-6 py-2 rounded transition ${
            loading
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {loading ? "Running..." : "Submit"}
        </button>
      </div>

      {/* 3) Error alert, if any */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* 4) If we have rounds, map each to a RoundViz */}
      {rounds && (
        <div className="space-y-6">
          {rounds.map((r, idx) => (
            <RoundViz
              key={idx}
              roundNumber={idx}
              tableItems={r.table} // e.g. ["pen","paper"]
              winnerIndex={r.winner}
              studentResources={[student0, student1, student2]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
