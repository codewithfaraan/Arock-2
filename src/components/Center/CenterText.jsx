import React from "react";
import HeroText from './HeroText';
import SubHeading from './SubHeading'

function CenterText() {
    return (
        <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%]">
            <HeroText />
            <SubHeading />
        </div>
    )
}

export default CenterText