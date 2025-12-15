import React from "react";
import Sidebar from "../sidebar/sidebar.js";
import "./layout.css";

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        {children}
      </main>
    </div>
  );
}
