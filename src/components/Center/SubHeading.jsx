import React from "react";
import 'remixicon/fonts/remixicon.css';

function SubHeading() {
    return (
        <div className="flex justify-between items-center">
            <div className="flex uppercase font-[a4] items-start gap-2 sm:gap-4 relative left-[14%] top-4 sm:static">
                <i className="ri-play-mini-fill py-3 px-4 rounded-full border-2 border-solid border-white" style={{padding: "0.75rem 1rem"}}></i>
                <h3>PLay <br /><span className="w-20"> The Film</span></h3>
            </div>
            <div className="flex gap-40 uppercase font-[a4]">
                <span className="relative left-[25%] top-3.5 sm:static"><h3><span>creater</span> <br /> curator</h3></span>
                <span className="relative -left-[16%] top-3.5 sm:static"><h3><span className="w-30">New york </span><br /> <span className="w-30">los angeles</span></h3></span>
            </div>
        </div>
    )
}

export default SubHeading