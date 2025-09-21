import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit"

 interface Todo {
   
      id : number,
      text : string,
      isCompleted: boolean
   
 }

 interface UserTodo {
    todos: Todo[],
    filter: "All" | "Active" |"Completed"
 }

 const initialState: UserTodo = {
  todos: [
    { id: 1, text: "Learn Redux", isCompleted: false },
    { id: 2, text: "Build a Todo App", isCompleted: true }
  ],
  filter: "All"
};

  
const todoSlice =  createSlice({
    name : "todos",
    initialState,
    reducers : {
      addTodo : (state, action :PayloadAction<string>) =>{
        state.todos.push({
            id: Date.now(),
            text: action.payload,
            isCompleted: false
        })
      },

      toggleTodo:(state, action: PayloadAction<number>) => {
        const todo = state.todos.find((todo) => todo.id === action.payload);
        if (todo) {
            todo.isCompleted = !todo.isCompleted;
        }
        },

        deleteTodo:(state, action: PayloadAction<number>) =>{
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },
        setFilter:(state, action: PayloadAction<"All" | "Active" | "Completed">) =>{
        state.filter = action.payload
        }
    }
})

export const{addTodo, toggleTodo, deleteTodo, setFilter} = todoSlice.actions;
export default todoSlice.reducer