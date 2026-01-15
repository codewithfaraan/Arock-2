import React from "react";
import 'remixicon/fonts/remixicon.css';

function SubHeading() {
    return (
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <div style={{display: "flex", textTransform: "uppercase", fontFamily: "a4", alignItems: "start", gap: "1rem"}}>
                <i className="ri-play-mini-fill" style={{padding: "0.75rem 1rem", borderRadius: "50%", border: "2px solid #fff"}}></i>
                <h3>PLay <br /> The Film</h3>
            </div>
            <div style={{display: "flex", gap: "10rem", textTransform: "uppercase", fontFamily: "a4"}}>
                <h3>creater <br /> curator</h3>
                <h3>New york <br /> los angeles</h3>
            </div>
        </div>
    )
}

export default SubHeading