import React, { use } from "react";
import { useNavigate } from "react-router-dom";
function Student() {
  const navigate = useNavigate();
  return (
    <>
      <div>
        <h2>Name:Fadel chaaban</h2>
        <h2>Age:22</h2>
        <h2>City:chhim</h2>
        <button
          onClick={() => {
            navigate(-1);
          }}
        >
          Go home
        </button>
      </div>
    </>
  );
}

export default Student;
