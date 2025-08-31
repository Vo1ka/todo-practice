import { useState } from 'react';
import './Formtodo.css'
import { Priority } from '../../utils/enum';
import { useAppDispatch } from '../../hooks/useTypedRedux';
import { addTodo } from '../../store/slices/todoSlice';

const FormTodo = () => {
    const [title, setTitle] = useState<string>('');
    const [priority, setPriority] = useState<Priority>(Priority.Medium);
    const dispatch = useAppDispatch();

    const handleSubmit = (e:React.FormEvent) => {
        e.preventDefault();
        if (title.trim()){
            dispatch(addTodo({title, priority}))
            setTitle('')
        }
    }


    return(
        <form className='form-todo' 
        onSubmit={handleSubmit}>

            <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='Enter Task...'
            />
            <select
            value={priority}
            onChange={(e)=>setPriority(e.target.value as Priority)}
            >
                {Object.values(Priority).map((p) => (
                <option key={p} value={p}>{p}</option>
                ))}
            </select>

            <button type='submit'>Add</button>

        </form>
    )
}

export default FormTodo;