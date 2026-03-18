import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "/todo/todoSlice";
import { useState } from "react";

function Todo() {

  const [text, setText] = useState("");
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if(text.trim() !== ""){
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div>

      <h2>Redux Toolkit Todo App</h2>

      <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none"
              }}
              onClick={()=>dispatch(toggleTodo(todo.id))}
            >
              {todo.text}
            </span>

            <button onClick={()=>dispatch(deleteTodo(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Todo;