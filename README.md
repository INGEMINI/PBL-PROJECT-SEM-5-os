# Deadlock Simulator using Python

A Python-based simulator that models deadlock scenarios in operating systems using resource allocation graphs. This project helps visualize and understand how deadlocks occur, how they can be detected, and how resource requests impact system state. Ideal for OS coursework, system design demos, and educational use.

---

## 📚 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [How It Works](#how-it-works)
- [Folder Structure](#folder-structure)
- [Use Cases](#use-cases)
- [License](#license)
- [Author](#author)
- [Future Improvements](#future-improvements)

---

## 📖 Overview

Deadlocks are a critical concept in operating systems where processes wait indefinitely for resources held by each other. This simulator demonstrates:
- How processes and resources interact
- How circular wait conditions lead to deadlocks
- How deadlock detection algorithms work

The simulator uses Python to model processes, resources, and allocation graphs, and provides console-based output to trace system state.

---

## 🔍 Features
- Simulates multiple processes and resources
- Models resource allocation and request graphs
- Detects deadlock conditions using graph traversal
- Prints system state and deadlock status step-by-step
- Configurable number of processes and resources

---

## 🧠 Tech Stack

| Component   | Technology |
|-------------|------------|
| Language    | Python     |
| Execution   | CLI-based  |
| Algorithms  | Graph traversal, cycle detection |

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/MegarusherSamarth/Deadlock-Simulator-using-Python
cd Deadlock-Simulator-using-Python
```

### 2. Run the simulator
```bash
python deadlock_simulator.py
```

> Make sure you have Python 3.x installed.

---

## ⚙️ How It Works

1. **Initialization**:
   - Define processes and resources
   - Set initial allocations and requests

2. **Simulation**:
   - Build a resource allocation graph
   - Traverse the graph to detect cycles

3. **Deadlock Detection**:
   - If a cycle is found → deadlock exists
   - If no cycle → system is safe

4. **Output**:
   - Console prints show allocation matrix, request matrix, and deadlock status

---

## 📁 Folder Structure

```
Deadlock-Simulator-using-Python/
├── deadlock_simulator.py   # Main simulation logic
├── README.md               # Project documentation
└── LICENSE                 # Open-source license
```

---

## 🧪 Use Cases
- Operating system coursework and assignments
- Teaching deadlock detection algorithms
- Simulating resource allocation in distributed systems
- Base for building GUI-based deadlock visualizers

---

## 📄 License

This project is licensed under the MIT License.  
See the [LICENSE](LICENSE) file for full details.

---

## 🙌 Author

**MegarusherSamarth**  
Visionary technologist focused on modular, multi-tenant systems for real-world impact.  
GitHub: [@MegarusherSamarth](https://github.com/MegarusherSamarth)

---

## 💡 Future Improvements
- Add GUI using Tkinter or PyQt
- Integrate logging and visualization of graphs
- Support dynamic resource allocation and release
- Export simulation results to CSV or JSON
- Add unit tests and CI pipeline

---

## 🗣️ Feedback & Contributions

Feel free to fork, raise issues, or submit pull requests.  
For suggestions or collaboration, reach out via GitHub Issues or Discussions.
---
