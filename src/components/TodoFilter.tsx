import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setFilter } from "../store/addTodo";
import { motion } from "framer-motion";

const filters: Array<"All" | "Active" | "Completed"> = ["All", "Active", "Completed"];

const TodoFilter = () => {
  const dispatch = useDispatch();
  const filter = useSelector((state: RootState) => state.todos.filter);

  return (
    <div className="flex justify-center gap-2 sm:gap-4 mt-4 flex-wrap">
      {filters.map((f) => (
        <motion.button
          key={f}
          whileTap={{ scale: 0.9 }}
          onClick={() => dispatch(setFilter(f))}
          disabled={filter === f}
          className={`px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition shadow-sm 
            ${
              filter === f
                ? "bg-blue-500 text-white cursor-default"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
        >
          {f}
        </motion.button>
      ))}
    </div>
  );
};

export default TodoFilter;
