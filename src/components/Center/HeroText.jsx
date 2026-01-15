import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

function HeroText() {

    const textRef = useRef(null);

    useGSAP(() => {
        let clutter = "";
        const splittedText = textRef.current.textContent.split("");

        splittedText.forEach((e) => {
            clutter += `<span>${e}</span>`
        });
        textRef.current.innerHTML = clutter;

        gsap.from("h1 span", {
            y: 100,
            delay: 2.75,
            opacity: 0,
            stagger: 0.1,
        })
    })
    
    return (
        <div>
            <h1 ref={textRef} style={{fontFamily: 'u8', fontSize :"12.91vw", textTransform: "uppercase", fontWeight: "900", lineHeight: "17vw", textAlign: "center",}}>Arock</h1>
        </div>
    );
};

export default HeroText;