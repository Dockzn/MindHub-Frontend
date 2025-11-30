import React from "react";
import "./ponto.css";

export default function Ponto({ color='verde' }){
    const classe = `ponto ponto-${color}`.trim();
    return(
        <div className={classe}></div>
    )
}