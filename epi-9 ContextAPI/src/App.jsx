import React, { createContext, useState } from "react"; // ✅ React & hooks import
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";

// ✅ Create & export Context (named export)
export const UserContext = createContext();

function App() {
  // ✅ Initialize user state
  const [user, setUser] = useState({
    uName: "Sherlin Jasmine",
    age: 20,
    email: "pattu458@gmail.com",
  });

  return (
    // ✅ Provide user state to all child components
    <UserContext.Provider value={{ user, setUser }}>
      <Header />
      <Content />
      <Footer />
    </UserContext.Provider>
  );
}

// ✅ Default export of App component
export default App;