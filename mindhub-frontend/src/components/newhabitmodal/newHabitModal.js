import React, { useState } from "react";
import "./newHabitModal.css";

export default function NewHabitModal({ onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState(1);
  const [unit, setUnit] = useState("vezes");
  const [days, setDays] = useState([]);
  const [notes, setNotes] = useState("");

  const weekDays = [
    { key: "mon", label: "Seg" },
    { key: "tue", label: "Ter" },
    { key: "wed", label: "Qua" },
    { key: "thu", label: "Qui" },
    { key: "fri", label: "Sex" },
    { key: "sat", label: "Sáb" },
    { key: "sun", label: "Dom" },
  ];

  function toggleDay(dayKey) {
    setDays((prev) =>
      prev.includes(dayKey) ? prev.filter((d) => d !== dayKey) : [...prev, dayKey]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      alert("Por favor, informe o nome do hábito.");
      return;
    }

    const newHabit = {
      id: Date.now(),
      title: title.trim(),
      goal: Number(goal) || 1,
      unit,
      days,
      notes: notes.trim(),
      progress: 0,
    };

    if (typeof onAdd === "function") onAdd(newHabit);
    if (typeof onClose === "function") onClose();
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal">
        <header className="modal-header">
          <h2 id="modal-title">Novo Hábito</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fechar">✕</button>
        </header>

        <div className="modal-body">
          {/* protótipo (apenas referência visual) */}
          <img
            className="prototype-illustration"
            src="/mnt/data/98fc03f5-8bb7-4370-a532-7e10c4001992.png"
            alt="protótipo MindHub"
          />

          <form className="habit-form" onSubmit={handleSubmit}>
            <label>
              Nome do hábito
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Meditar 10 minutos"
                autoFocus
              />
            </label>

            <div className="row">
              <label className="small">
                Meta
                <input
                  type="number"
                  min="1"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </label>

              <label className="small">
                Unidade
                <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                  <option value="vezes">vezes</option>
                  <option value="minutos">minutos</option>
                  <option value="páginas">páginas</option>
                </select>
              </label>
            </div>

            <div className="weekdays">
              <span>Dias</span>
              <div className="days-list" role="group" aria-label="Selecionar dias da semana">
                {weekDays.map((d) => (
                  <button
                    type="button"
                    key={d.key}
                    className={`day-btn ${days.includes(d.key) ? "active" : ""}`}
                    onClick={() => toggleDay(d.key)}
                    aria-pressed={days.includes(d.key)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <label>
              Observações (opcional)
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Fazer antes de dormir"
              />
            </label>

            <div className="actions">
              <button type="button" className="btn secondary" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn primary">
                Salvar hábito
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
