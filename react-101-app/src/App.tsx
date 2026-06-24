// import ListGroup from "./componenets/ListGroup";

// const list = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
// const handleSelectItem = (item: string) => {
//   console.log(item);
// };
//const handleClick = () => {
//   setAlertVisible(true);
// };
import { useState } from "react";
import Alert from "./componenets/Alert";
import Button from "./componenets/Button";

function App() {
  const [alertVisible, setAlertVisible] = useState(false);
  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisible(false)}>My Alert</Alert>
      )}
      <Button onClick={() => setAlertVisible(true)} color="success">
        My Button
      </Button>
    </div>
  );
  // return <div> <ListGroup items={list} heading="Cities" onSelectItem={handleSelectItem} /> </div>
}

export default App;
