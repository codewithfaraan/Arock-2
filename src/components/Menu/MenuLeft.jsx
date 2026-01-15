import React from "react";
const MenuLeft = (props) => {

    const menuBarCloses = () => {
        props.setMenuOpen(false)
    }

    return (
        <div style={{width: "66.666667%", height: "100%", padding: "3.5rem 8rem", display: "flex", gap: "23px"}}>
            <div style={{height: "100%", width: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <img style={{height: "100%", width: "100%", objectFit: "cover", objectPosition: "center", position: "absolute", opacity: "0.2", scale: "0.97"}} src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img style={{height: "100%", width: "100%", objectFit: "cover", objectPosition: "center", position: "absolute", opacity: "0.5", scale: "0.94"}} src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img style={{height: "100%", width: "100%", objectFit: "cover", objectPosition: "center", position: "absolute", opacity: "0.7", scale: "0.91"}} src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img style={{height: "100%", width: "100%", objectFit: "cover", objectPosition: "center", position: "absolute", opacity: "0.5"}} src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
            </div>
            <div onClick={menuBarCloses} style={{textTransform: "uppercase", cursor: "pointer", fontFamily: "a4"}}>
                Close
            </div>
        </div>
    );
};

export default MenuLeft; 