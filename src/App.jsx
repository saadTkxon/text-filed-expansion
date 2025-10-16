import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const textareaRef = useRef(null);

  // Automatically expand the textarea as you type
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 150) + "px";
    }
  }, [message]);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}> Expanding Text Field</h1>

      <textarea
        ref={textareaRef}
        value={message}
        placeholder="Type your message..."
        onChange={(e) => setMessage(e.target.value)}
        style={styles.textarea}
        rows="1"
      />

      <button style={styles.button} onClick={() => setMessage("")}>
        Clear
      </button>
    </div>
  );
}

//  Inline CSS styles (simple and clean)
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "#f4f4f4",
    fontFamily: "sans-serif",
    padding: "20px",
  },
  heading: {
    marginBottom: "20px",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    width: "300px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    resize: "none",
    overflowY: "auto",
    maxHeight: "150px",
    boxSizing: "border-box",
    outline: "none",
  },
  button: {
    marginTop: "10px",
    padding: "8px 15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default App;
