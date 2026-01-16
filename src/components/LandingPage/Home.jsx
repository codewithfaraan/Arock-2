import React, { useRef } from "react";
import NavBar from "../Navbar/NavBar";
import CenterText from "../Center/CenterText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Black from "./Black";

function Home(props) {

    const pageRef = useRef(null);

    useGSAP(() => {
        gsap.from(pageRef.current, {
            opacity: 0,
            delay: 1.8,
            duration: 1,
            y: 50,
            scale: 1.05,
        })
    });
    return (
            <div>
                <Black />
                <div ref={pageRef} className="h-screen w-full opacity-100 bg-[url(https://images.prismic.io/arock-website-2023/d4147892-cb03-4582-af32-326bb109803f_AROCK-_1502.jpg?fm=webp&q=100&fit=crop)] bg-cover bg-[60%_40%]">
                    <NavBar menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen} />
                    <CenterText />
                </div>
            </div>
    );
};

export default Home;