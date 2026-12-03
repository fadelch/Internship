import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; //Browser read the browser by2ra el links
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import Teams from "./Components/Teams";
import Prices from "./Components/Prices";
import Header from "./Components/Header";
import Student from "./Components/Student";
function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/Footer" element={<Footer />}></Route>
          <Route path="/Teams" element={<Teams />}></Route>
          <Route path="/Prices" element={<Prices />}></Route>
          <Route path="/student" element={<Student />}></Route>
          {/* <Route path="/*" element={<h2>Error</h2>}></Route> */}
          <Route path="/" element={<Home />}></Route>
        </Routes>
        {/* <Routes>

        <Route path="/student" element={<Student />}></Route>
        </Routes>  we only use one route*/}
      </Router>
    </>
  );
}

export default App;
