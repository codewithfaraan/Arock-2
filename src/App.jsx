import React, { useState } from "react";
import LoadParent from "./components/Loading/LoadParent";
import Home from "./components/LandingPage/Home";
import MenuPage from "./components/Menu/MenuPage";

function App() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div style={{height: "100vh", backgroundColor: "#111", overflow: "hidden"}}>
      <MenuPage menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <LoadParent />
      <Home menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </div>
  )
}

export default App