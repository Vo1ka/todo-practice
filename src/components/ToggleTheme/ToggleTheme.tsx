
import { useAppDispatch, useAppSelector } from '../../hooks/useTypedRedux';
import { toggleTheme } from '../../store/slices/themeSlice';
import { RootState } from '../../types/store/store';
import './toggletheme.css'

const ToggleTheme = () => {

    const theme = useAppSelector((state:RootState)=> state.theme.mode)
    const dispatch = useAppDispatch();
    return(
        <button 
        onClick={() => dispatch(toggleTheme())}
        className={`theme-toggle ${theme}`}
        >
            {theme === 'light' ? '🌙' : '☀️'}
        </button>

    )
}

export default ToggleTheme;