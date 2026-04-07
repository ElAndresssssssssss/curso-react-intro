import { CompleteIcon } from '../TodoIcon/CompleteIcon' /* .. means go up one folder level, example below */
import { DeleteIcon } from '../TodoIcon/DeleteIcon'
/* start here:     src/TodoItem/
  go up (..):     src/
  go into:        src/TodoIcon/
  find file:      DeleteIcon */
function TodoItem(props) {
  return (
    <li className="TodoItem">
      <CompleteIcon
        completed={props.completed}
        onComplete={props.onComplete} /* onComplete means the function to be called when the complete icon is clicked */
      />

      <p className={`TodoItem-p ${props.completed && "TodoItem-p--complete"}`}>
        {props.text}
      </p>

      <DeleteIcon
        onDelete={props.onDelete}
      />
    </li>
  );
}

export { TodoItem };