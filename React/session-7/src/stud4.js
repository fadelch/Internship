import React from "react";
import { X1 } from "./App";
import { X2 } from "./App";
import { useContext } from "react";

function Stud4() {
  const a = useContext(X1);
  const b = useContext(X2);
  return (
    // <div>
    //   <X1.Consumer>
    //     {(a) => {
    //       <X2.Consumer>
    //         {(b) => {
    //           <h2>
    //             {" "}
    //             my name is : {a} , I live in : {b}
    //           </h2>;
    //         }}
    //       </X2.Consumer>; instead of using this we can simply use the usecontext
    //     }}
    //   </X1.Consumer>
    // </div>

    <div>
      <h2>
        name is {a} and city is {b}
      </h2>
    </div>
  );
}
export default Stud4;
