import React, { useContext } from "react";
import { UserContext } from "../App";

const Header = () => {
  const { user } = useContext(UserContext);

  return (
    <header>
      <h1>ToDo List -</h1>
      <p>{user?.uName || "Guest"}</p>
    </header>
  );
};

export default Header;