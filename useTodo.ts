import { useEffect, useReducer } from 'react'
import type { stateType } from '../08-useReducer/todoReducer';
import { todoReducer } from '../08-useReducer/todoReducer';

const initialState: stateType[] = [
    // {
    //     id: new Date().getTime(),
    //     description: 'Recolectar la piedra del alma',
    //     done: false
    // },
];

const init = () => {
    return JSON.parse(localStorage.getItem('todos') || '') as stateType[];
}

const useTodo = () => {

    const [todos, dispatch] = useReducer(todoReducer, initialState, init);

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));

    }, [todos]);

    const handleNewTodo = (todo: stateType) => {
        const action = {
            type: '[TODO] Add Todo',
            payload: todo
        };

        dispatch(action);
    };

    const handleDeleteTodo = (todo: stateType) => {
        dispatch({
            type: '[TODO] Remove Todo',
            payload: todo
        });
    }

    const handleToggleTodo = (todo: stateType) => {
        dispatch({
            type: '[TODO] Toggle Todo',
            payload: todo
        });
    }


    return {
        todos,
        todosCount: todos.length,
        pendingTodosCount: todos.filter(todo => !todo.done).length,
        handleDeleteTodo,
        handleToggleTodo,
        handleNewTodo,
    }
}

export default useTodo;
