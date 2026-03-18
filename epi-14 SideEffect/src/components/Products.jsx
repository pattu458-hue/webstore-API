import React, { useEffect ,useState} from 'react'
import { Outlet ,Link} from 'react-router-dom'
import Button from 'react-bootstrap/Button';

const Products = () => {
    let[count, setCount]= useState(0)
//     useEffect( () =>{
//     console.log("This EFFECT WILL RUN AFTER EVERY RENDER");
// })
// console.log("Initial Render")

 useEffect( () =>{
    console.log("This EFFECT WILL RUN AFTER EVERY RENDER");
},[])
useEffect( () =>{
    console.log("This EFFECT WILL RUn only dependency change");
},[count])

    

  return (
    <div>
    <h1>Products -{count} -{count1}</h1>
    <Button variant="primary" onClick={ ()=> setCount(count+1)}>Increase</Button>
    <Button variant="primary" onClick={ ()=> setCount1(count1+1)}>Increase</Button>
        <Link to ="list">List</Link>
        <Link to ="details"> Details</Link>
        <Outlet/>
        </div>
  )
}

export default Products