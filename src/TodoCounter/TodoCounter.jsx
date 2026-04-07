import React from 'react';
import { TodoContext } from '../TodoContext/TodoContext';

function TodoCounter() {
  const {
    completedTodos,
    totalTodos
  } = React.useContext(TodoContext);

  const result = completedTodos === totalTodos ? 'Congrats you\'ve completed all TODOs!' : `You've completed ${completedTodos} of ${totalTodos} TODOs.`;
  return (
    <h1 className="TodoCounter">
      {result}
    </h1>
  );
}

export { TodoCounter };