
import './App.css'
// function user(){
//   return "kesavan" ,456,true
// }
// console.log(user());
let isLogged = true;
let author ="kesavan"
function App() {
  
  return (
    <>
    {/* <div className="container"> */}
      <h1 style={{backgroundColor: "red", color: "white"}}>React jsx</h1>
      {/* <h1> Java script XML language</h1> */}
      
      {/* <input type ="text"></input> */}
      <label htmlFor="user">UserName:</label>
      <input id="user" type="text"/>
      
      <p>{author}</p>
      {
        isLogged && <p> Welcome to our website</p>
      }
      {/* <button onClick={newFun}></button> */}
      {/* </div> */}
    </>
  )
}

export default App
