import { useState } from "react";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.calculator}>
        <div style={styles.display}>{display || "0"}</div>

        <div style={styles.buttons}>
          <button style={styles.operator} onClick={clearDisplay}>C</button>
          <button style={styles.operator} onClick={() => handleClick("/")}>÷</button>
          <button style={styles.operator} onClick={() => handleClick("*")}>×</button>
          <button style={styles.operator} onClick={() => handleClick("-")}>−</button>

          <button style={styles.number} onClick={() => handleClick("7")}>7</button>
          <button style={styles.number} onClick={() => handleClick("8")}>8</button>
          <button style={styles.number} onClick={() => handleClick("9")}>9</button>
          <button style={styles.operator} onClick={() => handleClick("+")}>+</button>

          <button style={styles.number} onClick={() => handleClick("4")}>4</button>
          <button style={styles.number} onClick={() => handleClick("5")}>5</button>
          <button style={styles.number} onClick={() => handleClick("6")}>6</button>
          <button style={styles.operator} onClick={calculate}>=</button>

          <button style={{...styles.number, gridColumn: "span 2"}} onClick={() => handleClick("0")}>0</button>
          <button style={styles.number} onClick={() => handleClick(".")}>.</button>
        </div>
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
  calculator: {
    width: "300px",
    backgroundColor: "#2c2c3e",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
  },
  display: {
    backgroundColor: "#111",
    color: "#00ff99",
    fontSize: "28px",
    textAlign: "right",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    overflowX: "auto"
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px"
  },
  number: {
    padding: "15px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#3c3c5e",
    color: "white",
    cursor: "pointer"
  },
  operator: {
    padding: "15px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#ff9500",
    color: "white",
    cursor: "pointer"
  }
};

export default App;
