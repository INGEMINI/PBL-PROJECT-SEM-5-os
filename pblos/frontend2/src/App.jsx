import React, { useState } from "react";

export default function App() {
  const [inputs, setInputs] = useState([""]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (index, value) => {
    const updated = [...inputs];
    updated[index] = value;
    setInputs(updated);
  };

  const handleAdd = () => setInputs([...inputs, ""]);
  const handleRemove = (index) => {
    const updated = inputs.filter((_, i) => i !== index);
    setInputs(updated);
  };

  const handleSubmit = async () => {
    setError(null);
    setResults(null);

    const visitors = inputs.map((v) => parseInt(v));
    if (visitors.some((v) => isNaN(v) || (v !== 0 && v !== 1))) {
      setError("All entries must be 0 (Teacher) or 1 (Student)");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/run_library_scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitors }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Server error.");
      } else {
        setResults(data.results);
      }
    } catch (e) {
      setError("Could not reach the backend.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-semibold text-center">📚 Library Scene</h1>
      <p>0 = Teacher (priority), 1 = Student</p>

      {inputs.map((val, i) => (
        <div key={i} className="flex space-x-2 items-center">
          <label>Person {i + 1}:</label>
          <select
            value={val}
            onChange={(e) => handleChange(i, e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="">-- select --</option>
            <option value="0">Teacher</option>
            <option value="1">Student</option>
          </select>
          <button onClick={() => handleRemove(i)} className="text-red-500">
            ❌
          </button>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="bg-green-600 text-white px-4 py-1 rounded"
      >
        + Add Person
      </button>

      <div className="text-center">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`px-6 py-2 mt-4 rounded transition ${
            loading
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {loading ? "Processing..." : "Run Simulation"}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 border border-red-400 p-4 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {results && (
        <div className="space-y-4 mt-6">
          {results.map((r) => (
            <div key={r.id} className="p-4 border rounded shadow-sm">
              <p>
                👤 <strong>Person {r.id}</strong> ({r.type})
              </p>
              <p>⏳ Waiting Time: {r.waiting}</p>
              <p>⏱️ Turnaround Time: {r.turnaround}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
