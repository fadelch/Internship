import { useState, React, useState } from "react";
import "./App.css";
import Code from "./data";
import D2 from "./data2";
function App() {
  const [customers, setCus] = useState([
    { name: "fadel", age: "24", city: "chhim" },
    { name: "fadel", age: "24", city: "chhim" },
    { name: "fadel", age: "24", city: "chhim" },
  ]);
  const [x, setx] = useState(0);
  const [number, setNum] = useState(false);
  const AddNumber = () => {
    setx(x + 1);
    setNum(!num);
  };
  const [car, setCar] = useState({
    name: "",
    model: "",
  });
  const [y, setY] = useState([]);
  const Add = () => {
    setY([
      ...y,
      {
        id: x.length,
        value: Math.floor(Math.random() * 100), //mean kell link be hyda el array
      },
    ]); // mean dont change the old value just want an update
  };
  return (
    // <div className="dv1">
    //   {customers.map((element) => {
    //     <div key={element.name}>
    //       <D2 name={element.name} age={element.age} city={element.city} />
    //     </div>;
    //   })}
    // </div>
    <div className="dv1">
      <button onClick={AddNumber}>Change</button>
      <h2>{x}</h2>
      <h2 className={num ? "style1" : "style2"}>Fadel chaaban</h2>
      <input
        type="text"
        placeholder="Enter Car name"
        value={car.name}
        onChange={(Element) => {
          setCar({ ...car, name: Element.target.value }); //... 5lilie klchi values el edem yali bde sewilo update yali howe el name
        }}
      />
      <input
        type="text"
        placeholder="Enter Car name"
        value={car.model}
        onChange={(Element) => {
          setCar({ ...car, model: Element.target.value }); //... 5lilie klchi values el edem yali bde sewilo update yali howe el model
        }}
      />
      <h2>your Car name is : {car.name}</h2>
      <h2>model is : {car.model}</h2>
      <button onClick={Add}>Add Random Values</button>
      <ol>
        {y.map((item) => {
          <li key={item.id}>{item.value}</li>;
        })}
      </ol>
    </div>
  );
}

export default App;
