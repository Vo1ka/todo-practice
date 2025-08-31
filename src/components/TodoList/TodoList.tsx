
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useTypedRedux';
import { selectFilteredTodos } from '../../store/selectors';
import { deleteTodo, setPriorityFilter, setStatusFilter, toggleTodo } from '../../store/slices/todoSlice';
import { Priority } from '../../types/types';
import Todo from '../Todo/Todo';
import './TodoList.css'
import { RootState } from '../../types/store/store';
import PaginationControls from '../PaginationControls/PaginationControls';


const TodoList = () => {
    const todos = useAppSelector(selectFilteredTodos);
    const dispatch = useAppDispatch();

    const filter = useAppSelector((state:RootState) => state.todos.filter)
    const status = filter.status
    const priority = filter.priority
    const itemsPerPage = 5;
    const [currentPage, setCurrentPage] = useState(1);
    //Пагинация

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = todos.slice(indexOfFirstItem, indexOfLastItem)

    useEffect(() => {
        setCurrentPage(1);
      }, [status,priority]);

    useEffect(() => {
        const saved = localStorage.getItem('todos');
        if (saved) {
          console.log('Loaded from localStorage:', JSON.parse(saved));
        }
      }, []);
      useEffect(() => {
        const maxPage = Math.ceil(todos.length / itemsPerPage);
        if (currentPage > maxPage && maxPage > 0) {
          setCurrentPage(maxPage);
        }
      }, [todos.length, itemsPerPage, currentPage]);
      
    return(
        <div className='todo-list'>
            <div>
                <h2>My Tasks</h2>
                <input type="text" />
            </div>
            
            <select 
            onChange={(e) => dispatch(setStatusFilter(e.target.value as 'all' | 'completed' | 'active'))}
            >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            </select>
            <select 
            onChange={(e) => dispatch(setPriorityFilter(e.target.value as Priority | "all"))}
            >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            </select>

            {todos.length === 0 ? (
            <p className="empty-list">No tasks yet. Add one!</p>
            ) : todos.length <= itemsPerPage ? (
            todos.map((todo) => (
                <Todo 
                key={todo.id}
                item={todo}
                onDelete={() => dispatch(deleteTodo(todo.id))}
                onToggle={() => dispatch(toggleTodo(todo.id))}
                />
            ))
            ) : (
            <>
                {currentItems.map(todo => (
                <Todo 
                    key={todo.id}
                    item={todo}
                    onDelete={() => dispatch(deleteTodo(todo.id))}
                    onToggle={() => dispatch(toggleTodo(todo.id))}
                />
                ))}
                <PaginationControls 
                currentPage={currentPage} 
                totalItems={todos.length} 
                itemsPerPage={itemsPerPage} 
                onPageChange={setCurrentPage} 
                />
            </>
            )}
        </div>
    )
}

export default TodoList;