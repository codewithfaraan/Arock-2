import React from "react";
import Logo from "./Logo";
import Menu from "./Menu"

function NavBar(props) {
    return (
        <div style={{width: "100%", display: "flex", alignItems: "start", justifyContent: "space-between", padding: "1.75rem"}}>
            <Logo />
            <Menu menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen} />
        </div>
    )
}

export default NavBar