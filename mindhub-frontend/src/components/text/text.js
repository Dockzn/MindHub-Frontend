import React from "react";
import "./text.css";

export default function Text({
    children,
    size = "medium",
    weight = "regular",
    color = "primary",
    className = ""
}){
    const classes = `text text-${size} text-${weight} text-${color} ${className}`.trim();

    return(
        <p className={classes}>{children}</p>
    ) 
}