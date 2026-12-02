import React from "react";

function Count({ subject, count }) {
  return (
    <>
      {subject} : {count}
    </>
  );
}
export default React.memo(Count);
