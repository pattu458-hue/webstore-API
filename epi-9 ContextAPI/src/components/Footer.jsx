import React from "react";
import {UserContext} from '../App'
class Footer extends React.Component{
    render(){
  return (
    <footer>
      <h2>Footer </h2>
      <UserContext.Consumer>
        {
            ({user})=>{
                return(
                    <h1>{ user.uName} - {date.getFullyear()}</h1>
                )
            }
        }
      </UserContext.Consumer>
    </footer>
  );
};
}

export default Footer;