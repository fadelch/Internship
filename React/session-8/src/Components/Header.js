import React from "react";
import { Link } from "react-router-dom";
import "./index.css";
import { NavLink } from "react-router-dom";
function Header() {
  const style1 = (isActive) => ({
    color: isActive ? "#fff" : "0000",
    fontSize: isActive ? "30px" : "20px",
    textDecoration: isActive ? "none" : "underline",
    fontWeight: isActive ? "bold" : "normal",
  });
  return (
    <>
      <nav>
        <NavLink to={"/home"} style={style1}>
          Home
        </NavLink>
        <NavLink to={"/teams"} style={style1}>
          Teams
        </NavLink>
        <NavLink to={"/footer"} style={style1}>
          Footer
        </NavLink>
        <NavLink to={"/prices"} style={style1}>
          Prices
        </NavLink>
      </nav>
    </>
  );
}

export default Header;
