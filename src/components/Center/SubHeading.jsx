import React from "react";
import 'remixicon/fonts/remixicon.css';

function SubHeading() {
    return (
        <div className="flex justify-between items-center">
            <div className="flex uppercase font-[a4] items-start gap-4">
                <i className="ri-play-mini-fill py-3 px-4 rounded-full border-2 border-solid border-white" style={{padding: "0.75rem 1rem"}}></i>
                <h3>PLay <br /> The Film</h3>
            </div>
            <div className="flex gap-40 uppercase font-[a4]">
                <h3>creater <br /> curator</h3>
                <h3>New york <br /> los angeles</h3>
            </div>
        </div>
    )
}

export default SubHeading