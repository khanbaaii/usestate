import React, { useState } from "react";
import "./App.css";
const App = () => {
  const [Num, setNum] = useState(0);

  function Numincrease() {
    setNum(Num + 1);
  }
  function Numdecrease() {
    setNum(Num - 1);
  }
  return (
    <div>
      <h1>{Num}</h1>
      <button onClick={Numincrease}>increase</button>
      <button onClick={Numdecrease}>decrease</button>
    </div>
  );
};

export default App;
