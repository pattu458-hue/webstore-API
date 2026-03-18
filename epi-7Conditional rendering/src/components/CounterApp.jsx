import React, { useState } from 'react';
import styled from 'styled-components';

const Button = styled.button`
  width: 150px;
  height: 50px;
  background-color: blue;
  color: white;
  border: none;
  border-radius: 10px;
`;

const CounterApp = () => {
  const [count, setCount] = useState(0);

  const [data, setData] = useState("Success")

  let message;
  let remainingClick = 10- count;



  function handleIncrease() {
    setCount((prevCount) => prevCount + 1);
  }

  function resetCount(){
    setCount( (prevCount)=> { return prevCount =0})
  }

  if ( count<10){
    message =(
      <div>
        <h3>You Clicked {count}</h3>
        <p>Still {remainingClick}  more times to reach a 10% discount</p>
      </div>
    )
  }
  else if (count === 10){
    message = (
      <div>
        <h3>You Clicked {count}</h3>
        <p>you Unlocked a 10% discount</p>
      </div>

    )
  }

  else if ( count<20){
    message =(
      <div>
        <h3>You Clicked {count}</h3>
        <p>youre on the way to get more rewards! keep click for 20% discount</p>
      </div>
    )

  }

  else{
    message=(
      <div>
        <h3>You Clicked {count}</h3>
        <p>You've reach a top rewards! you are a Click Master</p>
      </div>
    )
  }

  let displayComp = ()=>{
    switch(data){
      case "Loading": return <LoadingComp></LoadingComp>
      break;
      case "Success": return <SuccessComp></SuccessComp>
      break;
      case "Error": return <ErrorComp></ErrorComp>
      break;
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Click to unlock Rewards 🤩 </h1>
      {message}
      {
        count >=30 && <Button onClick={resetCount}>Reset Click</Button>
      }

      <Button onClick={handleIncrease}>Click me!</Button>
      {displayComp()}

      {/* {count >= 10 ? (
        <p>You unlocked a 10% Discount</p>
      ) : (
        <p>Click 10 times to unlock Reward</p>
      )}
      {
      count >= 20 && <p>Youre a click master</p>
      } */}
    </div>
  );
};

export default CounterApp;

function LoadingComp(){
  return (
    <h3>Loading</h3>
  )
}
function SuccessComp(){
  return (
    <h3>Success😍</h3>
  )
}
function ErrorComp(){
  return (
    <h3>Error😢</h3>
  )
}