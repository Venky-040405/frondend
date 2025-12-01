import { BrowserRouter } from "react-router-dom";
import React, { useState } from 'react';
import Account from "./Account.jsx";

function App() {
  return (
    < div className="main" >
      <BrowserRouter>
      <Account />
      </BrowserRouter>
    </div >
  )
}

export default App;
