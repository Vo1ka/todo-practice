import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Priority, Task } from "../../types/types";


export interface TodoState {
    items: Task[],
    filter: {
        status: 'all' | 'completed' | 'active',
        priority: Priority | 'all'
    };
}

export const initialState: TodoState = {
    items: [],
    filter: {
      status: 'all',
      priority: 'all',
    },
  };

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action:PayloadAction<{title: string, priority: Priority}>) =>{
            const newTodo = {
                id: Date.now(),
                title: action.payload.title,
                completed: false,
                priority: action.payload.priority
            }
            state.items.push(newTodo)
        },
        deleteTodo: (state, action: PayloadAction<number>) =>{
            state.items = state.items.filter((item)=> item.id !== action.payload)
        },

        updateTodo: (state, action: PayloadAction<{id: number, changes:Partial<Task>}>) =>{
            const todo = state.items.find((item) => item.id == action.payload.id)
            if (todo) Object.assign(todo, action.payload.changes);
        },
        toggleTodo: (state, action: PayloadAction<number>) =>{
            const todo = state.items.find((item)=> item.id == action.payload)
            if (todo) todo.completed = !todo.completed;
        },
        setStatusFilter: (state, action: PayloadAction<"all" | "completed" | "active">) =>{
            state.filter.status = action.payload;
        },
        setPriorityFilter: (state, action: PayloadAction<Priority | 'all'>) =>{
            state.filter.priority = action.payload;
        },

    }
})


export const {addTodo, deleteTodo, toggleTodo, updateTodo, setStatusFilter, setPriorityFilter} = todoSlice.actions;
export default todoSlice.reducer;