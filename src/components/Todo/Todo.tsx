import { Task } from '../../types/types'
import './todo.css'

interface TodoProps {
    item: Task,
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
}

const Todo = ({ item, onDelete, onToggle }: TodoProps) =>{


    return(
        <div className={`todo ${item.completed ? "completed" : ""}`}>
        <input 
            type="checkbox" 
            checked={item.completed} 
            onChange={() => onToggle(item.id)} 
        />
        <h3>{item.title}</h3>
        <p>Priority: {item.priority}</p>
        <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
    )
}

export default Todo;