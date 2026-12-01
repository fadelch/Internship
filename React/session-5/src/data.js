// function Code(props) {
//   return (
//     <div>
//       <h2>Welcome {props.name}</h2>
//       <h2>{props.age}</h2>
//     </div>
//   );
// }
// export default Code;

// distructuring
function Code({ name = "", age = "", city = "" }) {
  return (
    <div>
      <h2>Welcome:{name}</h2>
      <h2>Age:{age}</h2>
      <h2>city:{city}</h2>
    </div>
  );
}
export default Code;
