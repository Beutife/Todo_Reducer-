import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../store/addTodo";
import { motion } from "framer-motion";

const TodoInput = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-6">
      {/* Label + Input */}
      <div className="w-full flex flex-col sm:flex-1">
        <label
          htmlFor="todoInput"
          className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1"
        >
          Add Activities here :
        </label>
        <input
          id="todoInput"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your todo..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200
                     focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
      </div>

      {/* Add Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleAdd}
        className="px-5 py-2 rounded-lg font-medium text-sm sm:text-base mt-5
                   bg-blue-200 hover:bg-blue-600 text-white shadow-md transition"
      >
        Add
      </motion.button>
    </div>
  );
};

export default TodoInput;
