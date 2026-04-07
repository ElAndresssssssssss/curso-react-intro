import { ReactComponent as CheckSVG } from './check.svg';
import { ReactComponent as DeleteSVG } from './delete.svg';

const iconTypes = {
  "check": (color) => <CheckSVG className="Icon-svg" fill={color} />, //the color here is the color that we receive as a prop when we call the function, and it is the color that we want to use for the icon
  "delete": (color) => <DeleteSVG className="Icon-svg" fill={color} />,
};

function TodoIcon({ type, color, onClick }) {
  return (
    <span
      className={`Icon-container Icon-container-${type}`}
      onClick={onClick}/* this says that when the icon is clicked, the onClick function will be called */
    >
      {iconTypes[type](color)} {/* this line is for displaying the appropriate icon based on its type and color */}
    </span>
  )
}

export { TodoIcon };