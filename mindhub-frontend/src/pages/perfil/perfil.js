import { Star, Flame, Target, Award, Trophy } from "lucide-react";
import "./perfil.css";

function getInitials(name) {
  if (!name) return "";
  return name
    .trim()
    .split(" ")
    .filter(part => part.length > 0)
    .map(part => part[0].toUpperCase())
    .join("")
    .slice(0, 2);
}

const badges = [
  { id: 1, title: "Semana Perfeita", streak: 7, earned: true },
  { id: 2, title: "Semana Perfeita #2", streak: 14, earned: false },
  { id: 3, title: "Semana Perfeita #3", streak: 21, earned: false },
];

const trophy = [
  { id: 4, title: "Persistência de 30 dias", streak: 30, earned: true },
  { id: 5, title: "Persistência de 60 dias", streak: 60, earned: false },
  { id: 6, title: "Persistência de 90 dias", streak: 90, earned: false },
];

export default function Perfil() {
  return (
    <div className="perfil-container">
      <div className="header-container">
        <h1>Perfil & Conquistas</h1>
        <p>Seu progresso e realizações 🏆</p>
      </div>

      <div className="profile-card">
        <div className="avatar">
          <span>{getInitials("João Silva")}</span>
        </div>

        <div className="profile-card-info">
          <div className="profile-card-name">
            <h2>João Silva</h2>
            <p>Membro desde Janeiro de 2025</p>
          </div>

          <div className="profile-card-badges">
            <span className="badge-level"><Star /> Nível 5</span>
            <span className="badge-ofense"><Flame /> Ofensiva: 22 dias</span>
          </div>
        </div>
      </div>

      <div className="stats-container">
        <div className="stats-card">
          <h4>Total de Pontos</h4>
          <p>1,250</p>
          <p>Pontos acumulados</p>
          <span><Star /></span>
        </div>

        <div className="stats-card">
          <h4>Hábitos Concluídos</h4>
          <p>156</p>
          <p>Últimos 30 dias</p>
          <span><Target /></span>
        </div>

        <div className="stats-card">
          <h4>Emblemas</h4>
          <p>2</p>
          <p>De 3 disponíveis</p>
          <span><Award /></span>
        </div>

        <div className="stats-card">
          <h4>Troféus</h4>
          <p>1</p>
          <p>De 3 disponíveis</p>
          <span><Trophy /></span>
        </div>
      </div>

      <div className="badges-container">
        <div className="badges-title">
          <span><Award /></span>
          <h3>Emblemas Semanais</h3>
        </div>

        <div className="badges-list">
          {badges.map(badge => (
            <div key={badge.id} className={`badges-card ${badge.earned ? "earned" : "disabled"}`}>
              <span><Award /></span>
              <div className="badge-info">
                <h5>{badge.title}</h5>
                <p>{badge.streak} dias consecutivos completos</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="trophy-container">
        <div className="trophy-title">
          <span><Trophy /></span>
          <h3>Troféus Mensais</h3>
        </div>

        <div className="trophy-list">
          {trophy.map(t => (
            <div key={t.id} className={`trophy-card ${t.earned ? "earned" : "disabled"}`}>
              <span><Trophy /></span>
              <div className="trophy-info">
                <h5>{t.title}</h5>
                <p>{t.streak} dias de dedicação</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
