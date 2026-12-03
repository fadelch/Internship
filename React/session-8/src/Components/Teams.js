import React from "react";
import { useNavigate } from "react-router-dom";
function Teams() {
  const naviagate = useNavigate();
  return (
    <>
      <div>
        <button
          onClick={() => {
            naviagate("/student");
          }}
        >
          Show Student
        </button>
      </div>
    </>
  );
}

export default Teams;
