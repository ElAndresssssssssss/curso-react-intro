import React from 'react';
import {useLocalStorage} from './useLocalStorage';

const TodoContext = React.createContext(); /* this is the context that we will use to share the state of the todos between the components */

function TodoProvider(props) { /* this is the provider that we will use to wrap the components that need to access the state of the todos */
    const { item: todos, saveItem: saveTodos, loading, error} = useLocalStorage('TODOS_V1', []); /* this saveTodos is a function that updates the todos in local storage */ /* is the same function than saveItem */ /* saveTodos and saveItem are connected but we could change the names  */ /*  and that is a hook, a way to connect functions  */
    const [searchValue, setSearchValue] = React.useState('');

    const completedTodos = todos.filter(
        todo => !!todo.completed
    ).length;
    const totalTodos = todos.length;

    const searchedTodos = todos.filter(
    (todo) => {
        if (!todo.text) return false; // ← guard against undefined text
        const todoText = todo.text.toLowerCase();
        const searchText = searchValue.toLowerCase();
        return todoText.includes(searchText);
    }
);

    const completeTodo = (text) => {
        const newTodos = [...todos];
        const todoIndex = newTodos.findIndex(
            (todo) => todo.text === text
        );
        newTodos[todoIndex].completed = true;
        saveTodos(newTodos);
    };

    const deleteTodo = (text) => { //text is the parameter that we receive when we call the function, and it is the text of the todo that we want to delete
        const newTodos = [...todos];
        const todoIndex = newTodos.findIndex(
            (todo) => todo.text === text
        );
        newTodos.splice(todoIndex, 1);
        saveTodos(newTodos);
    };

    const [openModal, setOpenModal] = React.useState(false);
    const addTodo = (text) => {
        const newTodos = [...todos];
        newTodos.push({
            completed: false,
            text,
        });
        saveTodos(newTodos);
    }
    return (
        <TodoContext.Provider value={{
            loading,
            error,
            totalTodos,
            completedTodos,
            searchValue,
            setSearchValue,
            searchedTodos,
            completeTodo,
            deleteTodo,
            openModal,
            setOpenModal,
            addTodo
        }}>
            {props.children}
        </TodoContext.Provider>
    ); /* this is the value that we will share with the components that are wrapped by the provider, and that is an object that contains all the state and functions that we want to share */  
}

export { TodoContext, TodoProvider };