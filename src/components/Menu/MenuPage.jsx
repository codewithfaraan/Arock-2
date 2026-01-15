import React, { useRef } from "react";
import MenuLeft from "./MenuLeft";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const MenuPage = (props) => {

    const menuRef = useRef(null);

    useGSAP(() => {
        if(props.menuOpen){
            gsap.to(menuRef.current, {
            top: 0,
        });
        } else {
            gsap.to(menuRef.current, {
            top: "100%",
        })
    }}, [props.menuOpen]);

    return (
        <div ref={menuRef} style={{position: "fixed", height: "100vh", width: "100vw", backgroundColor: "#111", top: "100%", zIndex: "50",}}>
            <MenuLeft menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen} />
        </div>
    );
};

export default MenuPage;