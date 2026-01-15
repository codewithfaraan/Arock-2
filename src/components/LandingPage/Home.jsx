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
                <div ref={pageRef} style={{height: "100vh", opacity: "1", width: "100%", backgroundImage: "url('https://images.prismic.io/arock-website-2023/d4147892-cb03-4582-af32-326bb109803f_AROCK-_1502.jpg?fm=webp&q=100&fit=crop')", backgroundSize: "cover", backgroundPosition: "60% 40%"}}>
                    <NavBar menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen} />
                    <CenterText />
                </div>
            </div>
    );
};

export default Home;