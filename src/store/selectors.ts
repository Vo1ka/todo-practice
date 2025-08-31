import {RootState}  from './../types/store/store'

export const selectFilteredTodos = (state: RootState) => {
    const { items } = state.todos;
    const {status , priority } = state.todos.filter;

    return items.filter(( todo ) => {
        const statusMatch = 
        status === 'all' || 
        (status === "completed" && todo.completed) ||
        (status === "active" && !todo.completed);

        const priorityMatch = priority === "all" || todo.priority === priority;


        return statusMatch && priorityMatch
        
    } )

}