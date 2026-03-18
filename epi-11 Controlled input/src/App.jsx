import React, { createContext, useState } from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";

// ✅ Named export for context
export const UserContext = createContext();

function App() {
  const [user, setUser] = useState({
    uName: "Sherlin Jasmine",
    age: 20,
    email: "pattu458@gmail.com",
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Header />
      <Content />
      <Footer />
    </UserContext.Provider>
  );
}

export default App;