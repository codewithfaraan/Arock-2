import React from "react";

function Menu(props) {
    
    const menuBarOpens = () => {
        props.setMenuOpen(true)
    };

    return (
        <div onClick={menuBarOpens} style={{fontFamily: "a4", textTransform: "uppercase", opacity: "0.8", cursor: "pointer"}}>Menu</div>
    )
}

export default Menu