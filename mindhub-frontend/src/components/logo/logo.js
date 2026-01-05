import React from "react";
import "./logo.css";

export default function Logo() {
  return (
    <div className="logo-container">
      <div className="logo-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="logo-svg"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="6"></circle>
          <circle cx="12" cy="12" r="2"></circle>
        </svg>
      </div>
      <h1 className="logo-title">MindHub</h1>
      <p className="logo-subtitle">Cultivador de Hábitos</p>
    </div>
  );
}
