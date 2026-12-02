import React from "react";
function Title({ name }) {
  return (
    <>
      <div>
        <h1>Title: {name} </h1>
      </div>
    </>
  );
}
export default React.memo(Title); //memo bycht8l 3l variable // bs nehke event bdna callback
