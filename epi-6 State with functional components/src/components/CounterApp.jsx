import React, { useState } from 'react'; // ✅ important

const CounterApp = () => {
  const [count, setCount] = useState(0); // initialize state to 0

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h3>Counter Application - {count}</h3>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleDecrease} style={{ marginLeft: '10px'}}>Decrease</button>
    </div>
  );
};

export default CounterApp;