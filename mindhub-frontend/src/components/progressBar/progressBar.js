import React from "react";
import "./progressBar.css";

export default function ProgressBar({ valor=0 }){
    return(
        <div className="progress-container">
            <div className="progress-bar" style={{ width: `${valor}%` }}></div>
        </div>
    )
}