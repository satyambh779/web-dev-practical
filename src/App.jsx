import React from "react";
import Parent from "./props/Parent.jsx";
import Fetch from "./fetchapi/Fetch.jsx";


function App() {
  return (
    <>
      <Fetch />
      <Parent />
      <div>App
      </div>
    </>
  );
}

export default App;