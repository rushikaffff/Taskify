import { motion } from "framer-motion";

function Progress({ todos }) {
  const completed = todos.filter((t) => t.completed).length;
  const percent = todos.length ? (completed / todos.length) * 100 : 0;

  return (
    <div className="progress">
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <small>
        {completed} / {todos.length} completed
      </small>
    </div>
  );
}

export default Progress;
