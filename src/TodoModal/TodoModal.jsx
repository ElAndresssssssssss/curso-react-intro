import React from 'react';
import { TodoContext } from '../TodoContext/TodoContext';
import ReactDOM from 'react-dom';


function Modal() {
  const { setOpenModal, addTodo } = React.useContext(TodoContext);
  const [newTodoValue, setNewTodoValue] = React.useState('');
  return ReactDOM.createPortal(
    <div className="ModalBackground">
      <div className="ModalContainer">
        <p>New todo</p>
        <label>Task</label>
        <input
          value={newTodoValue}
          onChange={(e) => setNewTodoValue(e.target.value)}
          type="text"
          placeholder="e.g. Buy groceries"
        />
        <div className="ModalButtons">
          <button onClick={() => setOpenModal(false)}>Cancel</button>
          <button onClick={() => {
            if (!newTodoValue.trim()) return; // ← don't add empty todos
            addTodo(newTodoValue);
            setNewTodoValue('');
            setOpenModal(false);
          }}>Add todo</button>
        </div>
      </div>
    </div>,
    document.getElementById('modal')
  );
}

export { Modal };