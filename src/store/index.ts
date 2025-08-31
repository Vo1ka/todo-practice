import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./slices/todoSlice";
import themeReducer from './slices/themeSlice'
import { localStorageMiddleware } from "./middleware/localStorageMiddleware";
import { TodoState } from "./../types/store/store";

const initialState: TodoState = {
  items: [],
  filter: {
    status: 'all',
    priority: 'all'
  }
};

const loadState = (): TodoState => {
  try {
    const savedState = localStorage.getItem('todos');
    return savedState ? JSON.parse(savedState) : initialState;
  } catch (e) {
    console.error('Failed to parse saved state', e);
    return initialState;
  }
};

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    theme: themeReducer
  },
  preloadedState: {
    todos: loadState()
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(localStorageMiddleware)
});

// Теперь RootState берётся из types/store.ts