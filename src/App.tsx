import './App.css'
import FormTodo from './components/FormTodo/FormTodo'
import TodoList from './components/TodoList/TodoList'
import ToggleTheme from './components/ToggleTheme/ToggleTheme'
import { useAppSelector } from './hooks/useTypedRedux'
import { RootState } from './types/store/store'



function App() {
  const theme = useAppSelector((state:RootState)=>state.theme.mode);

  return (
    <div className={`container ${theme === "light"? '' : 'dark'}`}>
      <h1>To-Do list with TypeScript</h1>
      <ToggleTheme />
       <FormTodo />
       <TodoList />
    </div>
  )
}

export default App
