import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const updatedTasks = [...tasks, task].sort();
    setTasks(updatedTasks);
    setTask("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.title}>Sahil's Todo Manager</h2>

        <div style={styles.inputSection}>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button style={styles.addBtn} onClick={addTask}>
            Add
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.map((t, index) => (
            <li key={index} style={styles.listItem}>
              {t}
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  body: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1e1e2f"
  },
  container: {
    width: "350px",
    backgroundColor: "#2c2c3e",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    color: "white"
  },
  title: {
    textAlign: "center",
    marginBottom: "15px"
  },
  inputSection: {
    display: "flex",
    marginBottom: "15px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none"
  },
  addBtn: {
    marginLeft: "10px",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00cc66",
    color: "white",
    cursor: "pointer"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "#3c3c5e",
    padding: "8px",
    borderRadius: "8px",
    marginBottom: "8px"
  },
  deleteBtn: {
    backgroundColor: "#ff4d4d",
    border: "none",
    color: "white",
    padding: "5px 8px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default App;
