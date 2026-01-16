import React from "react";
import Logo from "./Logo";
import Menu from "./Menu"

function NavBar(props) {
    return (
        <div className="w-full flex items-start justify-between" style={{ padding: "1.75rem"}}>
            <Logo />
            <Menu menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen} />
        </div>
    )
}

export default NavBar