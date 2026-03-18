import React from "react";
import styled from 'styled-components'
import CounterApp from "./CounterApp";

 const Button = styled.button
    
    `
    background-color : blue;
    color: white;
    width:100px;
    height : 50px;


    `

     const NewButton = styled(Button)
    `
    box-shadow : 10px 10px 10px black;
    background-color: red;
    `

const Content = () => {
    let headingStyle= {
        backgroundColor : "red",
        color: "white",
        boxShadow : "10px 10px 5px black"
    }

   let user ="kesavan"
   
    function printSomething(e){
      // console.log(e.target.innerText);
      //   console.log("hello");
        user ="murugasan"
        console.log(user)
    }

    function printSomething1(event){
      // console.log(event.target.innerText);
      //   console.log("Hello World");
        user = "rahul"
        console.log(user)
    }
    

  return (
    <main>
      <p style={ headingStyle}>Main Content-{user}</p>
      <Button onClick={printSomething}>Click me</Button>
      <NewButton onClick={ (e) =>{printSomething1(e)}}>Duplicate</NewButton>
      <CounterApp />
   </main>
  );
};

export default Content;