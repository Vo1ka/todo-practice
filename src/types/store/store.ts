import { ThemeState } from "../../store/slices/themeSlice";
import { Task, Priority } from "./../types";

export interface TodoState {
  items: Task[];
  filter: {
    status: 'all' | 'completed' | 'active';
    priority: Priority | 'all';
  };
}

// Тип для всего состояния хранилища
export type RootState = {
  todos: TodoState;
  theme: ThemeState;
};