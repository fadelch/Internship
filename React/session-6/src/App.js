import {
  useState,
  React,
  useEffect,
  createContext,
  act,
  useReducer,
} from "react";
import "./App.css";
import axios from "axios";
import Stud1 from "./stud1";
export const X1 = createContext();
export const X2 = createContext();
const initialState = {
  num1: 0,
  num2: 10,
};
const initialData = {
  loading: true,
  error: "",
  post: {},
};
const reducer = (state, action) => {
  switch (action.type) {
    case "Success":
      return {
        loading: false,
        error: "",
        post: action.payload,
      };
    case "Error":
      return {
        loading: false,
        error: "Error",
        post: {},
      };
    default:
      return state;
  }
};
const reduce = (state, action) => {
  switch (action.type) {
    case "Inc":
      return { ...state, num1: state.num1 + action.value };
    case "dec":
      return { ...state, num1: state.num1 - action.value };
    case "db":
      return { ...state, num1: state.num1 * action.value };
    case "reset":
      return initialState;
    case "Inc2":
      return { ...state, num2: state.num2 + action.value };
    case "dec2":
      return { ...state, num2: state.num2 - action.value };
    case "db2":
      return { ...state, num2: state.num2 * action.value };
    default:
      return state;
  }
};
function App() {
  const [x, setX] = useState({});
  const [id, setId] = useState("");
  // useEffect(() => {
  //   axios
  //     .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
  //     .then((res) => setX(res.data))
  //     .catch((err) => console.log("error"));
  // }, [id]);
  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/10`)
      .then((res) => {
        dispatch2({ type: "Success", payload: res.data });
      })
      .catch((err) => {
        dispatch2({ type: "Error", payload: err.message });
      });
  }, []);
  //reduce

  // const num = [10, 14, 12, 23];
  // const sum = (accumalotor, currentValue) => accumalotor + currentValue;
  // console.log(num.reduce(sum, 100)); // el reduce by3tine single value el useReduce btcht8l 3a kaza value

  const [count, dispatch] = useReducer(reduce, initialState); //dispatch ha ycha8el el action.type
  const [state, dispatch2] = useReducer(reducer, initialData);
  return (
    <div>
      <div>
        <input
          type="text"
          value={id}
          onChange={(id) => {
            setId(id.target.value);
          }}
        />
        <h2>{x.title}</h2>
      </div>
      <X1.Provider value={"fadel"}>
        <X2.Provider value={"beirut"}>
          <Stud1 />
        </X2.Provider>
      </X1.Provider>

      <div>
        <h2>Count number 1: {count.num1}</h2>

        <button
          onClick={() => {
            dispatch({ type: "Inc", value: 10 });
          }}
        >
          Inc
        </button>

        <button
          onClick={() => {
            dispatch({ type: "dec", value: 2 });
          }}
        >
          Dec
        </button>
        <button
          onClick={() => {
            dispatch({ type: "db", value: 3 });
          }}
        >
          Double
        </button>
        <button
          onClick={() => {
            dispatch({ type: "reset", value: 0 });
          }}
        >
          Reset
        </button>
        <h2> Count number 2: {count.num2}</h2>
        <button onClick={() => dispatch({ type: "Inc2", value: 1 })}>
          Inc2
        </button>
      </div>

      <div>
        {state.loading ? "loading..." : state.post.title}
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      </div>
    </div>
  );
}

export default App;
