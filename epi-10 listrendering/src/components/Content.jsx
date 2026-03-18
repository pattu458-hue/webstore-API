import React, { useState } from "react";
import Shop from "./Shop";
import { FaRegTrashAlt } from "react-icons/fa";


const Content = ({}) => {
  let [items, setItems] = useState([
    { id:1, label: "Html & CSS", checked : true},
     { id:2, label: "javascript", checked : true},
      { id:3, label: "React js", checked : false},

 ] );
  return (
    <main>
      {/* <Shop /> */}
      <div>
        <input type="text" />
        <button>Add</button>
      </div>
      <ul>
        {
          items.map( (item)=> {
            return(
              <li key ={item.id} className ="item">
                <input type ="checkbox" checked={item.checked} />
                <label>{item.label} </label>
                <FaRegTrashAlt role="button"  tabIndex={0}/>
              </li>
            )

          })
        }
      </ul>
    </main>
  );
};

export default Content;