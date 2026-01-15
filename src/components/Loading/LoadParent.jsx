import React from "react";
import LoadChild from "./LoadChild";

function LoadParent() {
    return (
        <div style={{ height: "0.25rem", width: "100%", backgroundColor: "transparent", position: "fixed", zIndex :"50"}}>
            <LoadChild />
        </div>
    )
}

export default LoadParent;