import React from "react";
import { TiThMenu } from "react-icons/ti";
function Navigation() {
  const openNavigation = () => {
    const navigationBar = document.getElementById("navigation");
    navigationBar.classList.toggle("toggledNavigation");
  };
  return (
    <div id="navigation">
      <span>Home</span>
      <span>Search</span>
      <span>Contact us</span>
      <span id="icon">
        <TiThMenu onClick={openNavigation} />
      </span>
    </div>
  );
}

export default Navigation;
