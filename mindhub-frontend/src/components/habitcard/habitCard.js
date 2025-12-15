export default function HabitCard({ name, progress }) {
  return (
    <div className="habit-card">
      <h3>{name}</h3>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p>{progress}%</p>
    </div>
  );
}
