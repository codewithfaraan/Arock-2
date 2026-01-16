import React, { useRef } from "react";

const MenuLeft = (props) => {

    const tiltRef = useRef(null);

    const menuBarCloses = () => {
        props.setMenuOpen(false)
    }

    const handleMouseMove = (e) => {
        const el = tiltRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -18;
        const rotateY = ((x / rect.width) - 0.5) * 18;

        el.style.transform = `
            perspective(1200px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    };

    const resetTilt = () => {
        if (!tiltRef.current) return;
        tiltRef.current.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    };

    return (
        <div className="w-full sm:w-2/3 h-full flex flex-col-reverse sm:flex-row gap-[23px]" style={{padding: "2rem 2rem"}}>
            <div
                ref={tiltRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
                className="h-[580px] sm:h-full w-full relative flex items-center justify-center transition-transform duration-150 ease-out [transform-style:preserve-3d]"
            >
                <img className="h-full w-full object-cover absolute opacity-[0.2] scale-[0.97]" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img className="h-full w-full object-cover absolute opacity-[0.5] scale-[0.94]" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img className="h-full w-full object-cover absolute opacity-[0.7] scale-[0.91]" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
                <img className="h-full w-full object-cover absolute opacity-[0.5]" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" alt="" />
            </div>
            <div
                onClick={menuBarCloses}
                className="uppercase cursor-pointer font-[a4] self-end sm:self-auto text-right relative -top-[2%] right-[40%] sm:top-[5%] sm:-right-[2%]"
            >
                Close
            </div>

        </div>
    );
};

export default MenuLeft;
