import React, { useState } from "react";
import "./dashboard.css";

import Sidebar from "../../components/sidebar/sidebar.js";
import ProgressCard from "../../components/progresscard/progressCard.js";
import HabitCard from "../../components/habitcard/habitCard.js";
import NewHabitModal from "../../components/newhabitmodal/newHabitModal";

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  // Exemplo temporário — depois será substituído pelos dados reais da API
  const habits = [
    { id: 1, name: "Beber água", progress: 70 },
    { id: 2, name: "Ler 20 min", progress: 40 },
    { id: 3, name: "Exercício", progress: 90 },
  ];

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="dashboard-content">
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <button className="btn-new-habit" onClick={() => setShowModal(true)}>
            + Novo Hábito
          </button>
        </header>

        <section className="progress-section">
          <ProgressCard title="Sequência Atual" value="0 dias" />
          <ProgressCard title="Maior Sequência" value="0 dias" />
          <ProgressCard title="Total de Hábitos" value={habits.length} />
          <ProgressCard title="Media Semanal" value="0" />
        </section>

        <section className="habits-section">
          <h2>Meus Hábitos</h2>
          <div className="habits-grid">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                name={habit.name}
                progress={habit.progress}
              />
            ))}
          </div>
        </section>
      </main>

      {showModal && <NewHabitModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
