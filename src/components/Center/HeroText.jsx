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
            <h1 ref={textRef} className="font-[u8] text-[20vw] sm:text-[12.91vw] uppercase font-black leading-[17vw] text-center">Arock</h1>
        </div>
    );
};

export default HeroText;