import React from 'react';
import { TodoContext } from '../TodoContext/TodoContext';

function TodoSearch(){
  const { searchValue, setSearchValue } = React.useContext(TodoContext);

  return (
    <input
      placeholder="Type something to search..."
      className="TodoSearch"
      value={searchValue}
      onChange={(event) => {
        setSearchValue(event.target.value); /* this is important because  */
      }}
    />
  );
}

export { TodoSearch };