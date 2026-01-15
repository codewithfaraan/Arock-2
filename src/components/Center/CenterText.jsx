import React from "react";
import HeroText from './HeroText';
import SubHeading from './SubHeading'

function CenterText() {
    return (
        <div style={{position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",}}>
            <HeroText />
            <SubHeading />
        </div>
    )
}

export default CenterText