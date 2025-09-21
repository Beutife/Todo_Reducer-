import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 dark:bg-gray-900 p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md sm:max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
           Todo App
        </h1>

        {/* Input Section */}
        <TodoInput />

        {/* Todo List */}
        <div className="mt-6">
          <TodoList />
        </div>

        {/* Filter Section */}
        <div className="mt-6">
          <TodoFilter />
        </div>
      </motion.div>
    </div>
  );
}

export default App;
