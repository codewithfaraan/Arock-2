import React from "react";
import LoadChild from "./LoadChild";

function LoadParent() {
    return (
        <div className="h-1 w-full bg-transparent fixed z-50">
            <LoadChild />
        </div>
    )
}

export default LoadParent;