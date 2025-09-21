import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../store/addTodo";
import { motion } from "framer-motion";

const TodoItem = ({ todo }: { todo: { id: number; text: string; isCompleted: boolean } }) => {
  const dispatch = useDispatch();

  return (
    <motion.li
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex items-center justify-between bg-white dark:bg-gray-800 shadow-md rounded-xl p-3 sm:p-4"
    >
      {/* Text */}
      <span
        className={`text-sm sm:text-base font-medium break-words ${
          todo.isCompleted ? "line-through text-gray-400" : "text-gray-800 dark:text-gray-200"
        }`}
      >
        {todo.text}
      </span>

      {/* Buttons */}
      <div className="flex gap-2 sm:gap-3">
        <button
          onClick={() => dispatch(toggleTodo(todo.id))}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium transition 
            ${
              todo.isCompleted
                ? "bg-yellow-400 hover:bg-yellow-500 text-white"
                : "bg-green-500 hover:bg-green-600 text-white"
            }
          `}
        >
          {todo.isCompleted ? "Undo" : "Complete"}
        </button>

        <button
          onClick={() => dispatch(deleteTodo(todo.id))}
          className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition"
        >
          Delete
        </button>
      </div>
    </motion.li>
  );
};

export default TodoItem;
