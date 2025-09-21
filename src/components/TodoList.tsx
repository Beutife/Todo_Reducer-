import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import type { RootState } from "../store";
import { motion, AnimatePresence } from "framer-motion";

const TodoList = () => {
  const { todos, filter } = useSelector((state: RootState) => state.todos);

  const filterTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.isCompleted;
    if (filter === "Completed") return todo.isCompleted;
    return true;
  });

  return (
    <div className="mt-4">
      {filterTodos.length === 0 ? (
        <p className="text-center text-gray-500 italic">No todos found </p>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence>
            {filterTodos.map((todo) => (
              <motion.li
                key={todo.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <TodoItem todo={todo} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
};

export default TodoList;
