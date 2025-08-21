// src/RoundViz.jsx
import React from "react";
import { FaPen, FaFileAlt, FaRegQuestionCircle } from "react-icons/fa";

const ICON_MAP = {
  pen: <FaPen size={24} />,
  paper: <FaFileAlt size={24} />,
  qpaper: <FaRegQuestionCircle size={24} />,
};

/**
 * Props:
 *  - roundNumber: 0-based (so pass 0 for “Round 1”, 1 for “Round 2”, etc.)
 *  - tableItems: ["pen"|"paper"|"qpaper", "pen"|"paper"|"qpaper"]
 *  - winnerIndex: 0, 1, or 2
 *  - studentResources: ["pen","paper","qpaper"] in the order [student0, student1, student2]
 */
export default function RoundViz({
  roundNumber,
  tableItems,
  winnerIndex,
  studentResources,
}) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      {/* Label: Round n */}
      <h3 className="text-lg font-semibold mb-2">Round {roundNumber + 1}</h3>

      {/* 1) The “Table” with two icons */}
      <div className="flex justify-center items-center space-x-8 mb-4">
        {tableItems.map((res, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center space-y-1 bg-gray-100 p-3 rounded-md"
          >
            {ICON_MAP[res]}
            <span className="text-sm capitalize">{res}</span>
          </div>
        ))}
      </div>

      {/* 2) Three Student cards, each showing their resource; highlight the winner */}
      <div className="flex justify-center space-x-4">
        {studentResources.map((res, idx) => {
          const isWinner = idx === winnerIndex;
          return (
            <div
              key={idx}
              className={`flex flex-col items-center space-y-1 border rounded-lg p-3 w-20
                ${
                  isWinner
                    ? "border-green-500 bg-green-50 shadow-md"
                    : "border-gray-200 bg-gray-50"
                }`}
            >
              <span className="font-medium">S{idx + 1}</span>
              {ICON_MAP[res]}
              <span className="text-xs capitalize">{res}</span>
              {isWinner && (
                <span className="text-green-700 text-sm">✔️ Done</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
