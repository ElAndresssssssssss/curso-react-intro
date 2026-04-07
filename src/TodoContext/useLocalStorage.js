import React from 'react';

function useLocalStorage(itemName, initialValue) { /* this is a custom hook for managing local storage, a hook is a function that allows you to "hook into" React state and lifecycle methods */ /*  hook in spanish is enganchar   */
  const [item, setItem] = React.useState(initialValue); /* initial value means the default value for the item */
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);


  React.useEffect(() => {
    setTimeout(() => {
      try {
        const localStorageItem = localStorage.getItem(itemName);

        let parsedItem;

        if (!localStorageItem) {
          localStorage.setItem(itemName, JSON.stringify(initialValue));
          parsedItem = initialValue;
        } else {
          parsedItem = JSON.parse(localStorageItem); /* All these lines about local storage help us to save the user info after rerender the page after an action (SAVE CHANGES) */
        }
        setItem(parsedItem);

        setLoading(false);

      } catch (error) {
        setLoading(false);
        setError(true);
      }
    },2000);
  },[]);/* the [] is to prevent a bucle */



    const saveItem = (newItem) => { /* newItem means the new value for the item */
      localStorage.setItem(itemName, JSON.stringify(newItem));
      setItem(newItem);
    };
    return { item, saveItem, loading, error  }; /* when having more than 2 elements, its better to return an object */
  }

export { useLocalStorage };