import React from "react";
function Button({ action, children }) {
  console.log("rendering", children);
  return (
    <>
      <br />
      <button onClick={action}>{children}</button>
    </>
  );
}
export default React.memo(Button);
