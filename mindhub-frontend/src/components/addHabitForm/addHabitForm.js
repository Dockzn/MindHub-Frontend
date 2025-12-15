import { useState } from "react";
import "./addHabitForm.css";

export default function AddHabitForm({ onAdd }) {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd({ name, goal: Number(goal), progress: 0 });
    setName("");
    setGoal("");
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Hábito"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Meta semanal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}
