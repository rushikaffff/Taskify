import { motion } from "framer-motion";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <motion.div
      className="todo-item"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
      layout
    >
      <motion.span
        className={`todo-text ${todo.completed ? "completed" : ""}`}
        onClick={() => toggleTodo(todo.id)}
        whileTap={{ scale: 0.95 }}
      >
        {todo.text} ({todo.priority})
      </motion.span>

      <motion.button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ❌
      </motion.button>
    </motion.div>
  );
}

export default TodoItem;
