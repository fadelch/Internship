import React, { useState } from "react";
import { useEffect, useRef } from "react";
function Timer() {
  const [timer, setTime] = useState(0);
  const x = useRef(null);

  useEffect(() => {
    x.current = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(x.current);
  }, []);
  return (
    <>
      <h2>Timer is {timer}</h2>
      {/* <input type="text" ref={x} /> */}
      <button onClick={() => clearInterval(x.current)}>Reset</button>
    </>
  );
}
export default Timer;
