import React from "react";

const Header = () => {
   let {user :{ uName}} = useContext(UserContext)
  return (
    <header> 
      <h1>ToDo List- </h1>
      <p>{uName}</p>
    </header>
  );
};

export default Header;