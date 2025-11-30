import React from "react";
import "./buttonMore.css";

export default function ButtonMore({children, onClick}){
    return (
        <>
        <div className="btn" onClick={onClick}>
            <button type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus mr-2 h-4 w-4"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                {children}
            </button>
        </div>
        </>
    )
}