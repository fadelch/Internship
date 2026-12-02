import React, { useState, useMemo } from "react";
function Counter() {
  const [counter1, setCounter] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const Add = () => {
    setCounter(counter1 + 1);
  };
  const add2 = () => {
    setCounter2(counter2 + 1);
  };
  const isEven2 = () => {
    return counter2 % 2 === 0 ? "Even" : "Odd";
  };
  const isEven = useMemo(() => {
    return counter1 % 2 === 0 ? "Even" : "Odd";
  }, [counter1]);
  return (
    <div>
      <button onClick={Add}>count 1: {counter1}</button>
      <br />
      <span>Counter 1 : {isEven}</span>
      <br />
      <button onClick={add2}>count 2: {counter2}</button>
      <br />
      <span>Counter 2: {isEven2()}</span>
    </div>
  );
}
export default Counter;
