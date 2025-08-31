import { Middleware } from '@reduxjs/toolkit';
import { RootState } from './../../types/store/store';

export const localStorageMiddleware: Middleware<
  object, // Тип для дополнительных аргументов (не нужен)
  RootState // Тип состояния
> = (store) => (next) => (action) => {
  const result = next(action);
  localStorage.setItem('todos', JSON.stringify(store.getState().todos));
  return result;
};