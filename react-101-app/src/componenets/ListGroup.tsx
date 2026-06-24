// <> ..</> is a React Fragment, which allows you to group multiple elements with no extra wrapper like <div>, reducing DOM Nodes.

/*Difference between calling and referencing a function in JavaScript
Referencing a function means using the function name without parentheses.

Example: const fn = doSomething;
Here fn is a reference to the function itself.
You can pass it around, store it in variables, or assign it as a callback.
Calling a function means using parentheses after the name.

Example: doSomething()
This executes the function immediately.
The result is whatever the function returns.

Common use case
Pass a reference as callback:
button.addEventListener("click", handleClick);
Call it directly:
handleClick();

*/

import MouseEvent, { useState } from "react";
interface ListGroupProps {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}
function ListGroup({ items, heading, onSelectItem }: ListGroupProps) {
  const list = items;
  // const list = [];

  // const handleClick = (event: React.MouseEvent<HTMLLIElement>) => {
  //   console.log(event);
  // }

  // let selectedIndex = -1;

  //Hooks
 // useState is a React Hook that allows you to add state to functional components.
  // It returns an array with two elements:
  // arr[0] current state value
  // arr[1] function to update it.

  const [selectedIndex, setSelectedIndex] = useState(-1); // destructuring the array returned by useState, intiralally selectedIndex is -1

  const listItems = list.map((city, index) => (
    <li
      className={
        selectedIndex === index ? "list-group-item active" : "list-group-item"
      }
      key={city}
      onClick={() => {
        setSelectedIndex(index);
        onSelectItem(city);
      }} 
    >
      {city}
    </li>
  ));
  const getMessage = () => {
    return list.length === 0 && "No items found.";
  };
  return (
    <>
      <h1>{heading}</h1>
      {getMessage()}
      {<ul className="list-group">{listItems}</ul>}
    </>
  );
}

export default ListGroup;
