import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { Car, Wrench, Wallet, AlertTriangle } from "lucide-react";
import { useCars } from "../context/CarContext";
import { getCarAlerts } from "../utils/alerts";
import { getAllMaintenances, costByMonth, costByType } from "../utils/stats";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899"];

export default function Dashboard() {
  const { cars } = useCars();

  const all = getAllMaintenances(cars);
  const total = all.reduce((sum, m) => sum + m.cost, 0);
  const monthly = costByMonth(all);
  const byType = costByType(all).filter((t) => t.value > 0);

  // Alertes urgentes (rouge ou orange) de toutes les voitures
  const urgent = cars.flatMap((car) =>
    getCarAlerts(car)
      .filter((a) => a.status.level !== "green")
      .map((a) => ({ car, ...a }))
  );

  return (
    <div>
      <h2 className="page-title">Tableau de bord</h2>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon blue"><Car size={22} /></div>
          <div>
            <p className="stat-label">Voitures</p>
            <p className="stat-value">{cars.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><Wrench size={22} /></div>
          <div>
            <p className="stat-label">Entretiens</p>
            <p className="stat-value">{all.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Wallet size={22} /></div>
          <div>
            <p className="stat-label">Coût total</p>
            <p className="stat-value">{total} DT</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><AlertTriangle size={22} /></div>
          <div>
            <p className="stat-label">Alertes</p>
            <p className="stat-value">{urgent.length}</p>
          </div>
        </div>
      </div>

      <div className="charts">
        <div className="card chart-box">
          <h3>Coût par mois (DT)</h3>
          {monthly.length === 0 ? (
            <p className="muted">Ajoutez des entretiens avec un coût.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthly}>
                <XAxis dataKey="month" tick={{ fill: "currentColor", fontSize: 12 }} />
                <YAxis tick={{ fill: "currentColor", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="total" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card chart-box">
          <h3>Coût par type</h3>
          {byType.length === 0 ? (
            <p className="muted">Aucune donnée pour le moment.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={byType} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {byType.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Alertes à traiter</h3>
        {urgent.length === 0 && <p className="muted">Aucune alerte, tout est en ordre ✅</p>}
        {urgent.map((u) => (
          <div key={`${u.car.id}-${u.type}`} className="alert-row">
            <div>
              <strong>{u.car.brand} {u.car.model}</strong>
              <p className="muted">{u.type}</p>
            </div>
            <div className="alert-right">
              <span className={`badge badge-${u.status.level}`}>
                {u.status.text}
                {u.status.remaining > 0 && ` (${u.status.remaining} km)`}
              </span>
              <Link to={`/car/${u.car.id}`}>Voir</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}