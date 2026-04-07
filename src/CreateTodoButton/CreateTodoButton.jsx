import React from 'react';
import { TodoContext } from '../TodoContext/TodoContext';

function CreateTodoButton() {
  const {
    setOpenModal
  } = React.useContext(TodoContext);
  return (
    <button
      className="CreateTodoButton"
      onClick={() => setOpenModal(true)}
    >+</button>
  );
}

export { CreateTodoButton };