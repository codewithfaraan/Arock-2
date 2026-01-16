import React from "react";

function Menu(props) {
    
    const menuBarOpens = () => {
        props.setMenuOpen(true)
    };

    return (
        <div onClick={menuBarOpens} className="font-[a4] uppercase opacity-[0.8] cursor-pointer">Menu</div>
    )
}

export default Menu