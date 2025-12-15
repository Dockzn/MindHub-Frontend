import "./progressCard.css";

export default function ProgressCard({ title, value }) {
  return (
    <div className="progress-card">
      <h3 className="progress-title">{title}</h3>
      <p className="progress-value">{value}</p>
    </div>
  );
}
