import { useState, React } from "react";
import "./App.css";
import Code from "./data";
function App() {
  //usestate (hooks)(function)
  // return React.createElement("h2", null, "fadel");
  // const x = { name: "fadel", age: 23, city: "chhim" };
  const x = [
    { name: "fadel", age: 23, city: "chhim" },
    { name: "ahmad", age: 24, city: "chhim" },
    { name: "ali", age: 25, city: "chhim" },
    { name: "cici", age: 25, city: "3amak" },
  ];
  const [t, setT] = useState(0); //useState(0) m3nta el initial value of x is 0
  const [y, setY] = useState([
    { name: "fadel", age: 23, city: "chhim" },
    { name: "ahmad", age: 24, city: "chhim" },
    { name: "ali", age: 25, city: "chhim" },
    { name: "cici", age: 25, city: "3amak" },
  ]);
  //set m3neta ya bzid 3le ya b3adel 3ale
  const Add = () => {
    setT(t + 1);
  };
  const db1 = () => {
    setT(t * 2);
  };
  const reset = () => {
    setT(0);
  };
  return (
    <div className="dv1">
      <h1 className="h1">Fadel chaaban</h1>
      <p className="p1">This is an example</p>

      {/* <Code name="fadel" age="22" city="chhim" /> */}
      {/* <Code name={x.name} age={x.age} city={x.city} /> */}
      {x.map((item) => {
        <Code name={item.name} age={item.age} city={item.city} />;
      })}
      {y.map((item) => {
        // <h1>
        //   {item.name} {item.age} {item.city}
        // </h1>;
      })}

      <h1>value of t: {t}</h1>
      <button onClick={Add}>Add</button>
      <button onClick={db1}>db1</button>
      <button onClick={reset}>reset</button>
    </div>
  );
}

export default App;
