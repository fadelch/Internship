import { useState, React, useState, useEffect } from "react";
import "./App.css";
import Code from "./data";
import D2 from "./data2";
function App() {
  const [x, setX] = useState(0);
  const [y, sety] = useState(0);
  const addx = () => {
    setX(x + 1);
  };
  const addy = () => {
    sety(y + 1);
  };
  useEffect(() => {
    console.log("fadel chaaban");
  }, [x]); //this arrays is a dependancy hone m3neta ha yt2sr be function el x bs
  useEffect(() => {
    const time = setInterval(addx, 1000);
    return () => {
      clearInterval(time);
    };
  }, []);
  return (
    <div>
      {x}
      <button onClick={addx}>Add</button>
      <button onClick={addy}>AddY</button>
    </div>
  );
}

export default App;
