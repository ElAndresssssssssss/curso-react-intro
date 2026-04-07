import React from 'react';
import { TodoCounter } from '../TodoCounter/TodoCounter';
import { TodoSearch } from '../TodoSearch/TodoSearch';
import { TodoList } from '../TodoList/TodoList';
import { TodoItem } from '../TodoItem/TodoItem';
import { CreateTodoButton } from '../CreateTodoButton/CreateTodoButton';
import { TodosLoading } from '../TodosLoading/TodosLoading';
import { TodosError } from '../TodosError/TodosError';
import { EmptyTodos } from '../TodosEmpty/TodosEmpty';
import { Modal } from '../TodoModal/TodoModal';
import { TodoContext } from '../TodoContext/TodoContext';
import { TodoLoadingCounter } from '../TodoLoadingCounter/TodoLoadingCounter';
import { InputLoading } from '../InputLoading/InputLoading';
import './App.css';

function AppUI() {
    const { loading, error, searchedTodos,completeTodo,deleteTodo,openModal, setOpenModal} = React.useContext(TodoContext);
    return (
        <>
            {(loading) && <TodoLoadingCounter />}
            {(!loading) && <TodoCounter />}
            
            {(loading) && <InputLoading/>}
            {(!loading) && <TodoSearch />}
            <TodoList>
                {loading && (
                    <>
                        <TodosLoading />
                        <TodosLoading />
                        <TodosLoading />
                    </>
                )}
                {error && <TodosError />}
                {(!loading && searchedTodos.length === 0) && <EmptyTodos />}

                {searchedTodos.map(todo => (
                    <TodoItem
                        key={todo.text}
                        text={todo.text}
                        completed={todo.completed}
                        onComplete={() => completeTodo(todo.text)}
                        onDelete={() => deleteTodo(todo.text)}
                    />
                ))}
            </TodoList>
            <CreateTodoButton onClick={() => setOpenModal(true)} />
            {openModal && <Modal />}
        </>
    );
}

export { AppUI };