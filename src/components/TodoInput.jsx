import { useState } from "react";
import { motion } from "framer-motion";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");

  const submit = () => {
    if (!text.trim()) return;
    addTodo(text, priority);
    setText("");
  };

  return (
    <div className="todo-input">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
      />
      <select onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <motion.button
        onClick={submit}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
      >
        Add
      </motion.button>
    </div>
  );
}

export default TodoInput;
