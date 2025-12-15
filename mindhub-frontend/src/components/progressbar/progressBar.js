import "./progressBar.css";

export default function ProgressBar({ progress, goal }) {
  const percent = Math.min((progress / goal) * 100, 100);

  return (
    <div className="progress-container">
      <div className="progress-fill" style={{ width: `${percent}%` }}></div>
    </div>
  );
}
