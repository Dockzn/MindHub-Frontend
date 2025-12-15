import React from "react";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">M</div>
        <h2 className="title">MindHub</h2>
        <p className="subtitle">Cultivador de Hábitos</p>
      </div>

      <nav className="menu">
        <ul>
          <li className="active">Dashboard</li>
          <li>Tabela de Hábitos</li>
          <li>Calendário</li>
          <li>Metas & Desafios</li>
          <li>Perfil</li>
        </ul>
      </nav>
    </aside>
  );
}
