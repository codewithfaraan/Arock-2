import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Black() {

    const blackRef = useRef(null);

    useGSAP(() => {
        gsap.to(blackRef.current, {
            y: "-100%",
            delay: 1.9,
            duration: 1.4,
            
        })
    });

    return (
        <div ref={blackRef} className="h-full w-full bg-[#111] absolute z-20" style={{height :"100%", backgroundColor: "#111", width: "100%", position: "absolute", zIndex: "20",}}>
        
        </div>
    );
};

export default Black;