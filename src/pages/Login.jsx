import { useState } from "react";
import {
  Car, User, Building2, Phone, Lock, Eye, EyeOff,
  ShieldCheck, Wrench, CalendarCheck, Search,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  { icon: Wrench, text: "Suivi complet de l'entretien" },
  { icon: ShieldCheck, text: "Alertes assurance, visite et vignette" },
  { icon: Search, text: "Historique visible avant de louer" },
  { icon: CalendarCheck, text: "Réservation simple avec prix calculé" },
];

export default function Login() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("client");
  const [form, setForm] = useState({ name: "", phone: "", password: "", agencyName: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const switchMode = (m) => {
    setMode(m);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") await login(form.phone, form.password);
      else await register({ ...form, role });
    } catch (err) {
      setError(err.message === "Failed to fetch" ? "Serveur injoignable. Lancez node server.js" : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <aside className="auth-hero">
        <div className="auth-brand">
          <Car size={32} />
          <span>Car Manager</span>
        </div>

        <h1>Louez en toute confiance.</h1>
        <p className="auth-lead">
          La plateforme qui relie les agences de location et les clients,
          avec un entretien transparent.
        </p>

        <ul className="auth-features">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text}>
              <span className="auth-feature-icon"><Icon size={18} /></span>
              {text}
            </li>
          ))}
        </ul>
      </aside>

      <main className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>{mode === "login" ? "Bon retour 👋" : "Créer un compte"}</h2>
          <p className="muted">
            {mode === "login"
              ? "Connectez-vous pour continuer."
              : "Choisissez votre profil pour commencer."}
          </p>

          <div className="auth-switch">
            <button type="button" className={mode === "login" ? "on" : ""} onClick={() => switchMode("login")}>
              Connexion
            </button>
            <button type="button" className={mode === "register" ? "on" : ""} onClick={() => switchMode("register")}>
              Inscription
            </button>
          </div>

          {mode === "register" && (
            <>
              <div className="role-pick">
                <button type="button" className={role === "client" ? "on" : ""} onClick={() => setRole("client")}>
                  <User size={26} />
                  <strong>Client</strong>
                  <small>Je veux louer une voiture</small>
                </button>
                <button type="button" className={role === "agency" ? "on" : ""} onClick={() => setRole("agency")}>
                  <Building2 size={26} />
                  <strong>Agence</strong>
                  <small>Je gère une flotte</small>
                </button>
              </div>

              <div className="input-icon">
                <User size={18} />
                <input name="name" placeholder="Votre nom" value={form.name} onChange={handleChange} required />
              </div>

              {role === "agency" && (
                <div className="input-icon">
                  <Building2 size={18} />
                  <input name="agencyName" placeholder="Nom de l'agence" value={form.agencyName} onChange={handleChange} />
                </div>
              )}
            </>
          )}

          <div className="input-icon">
            <Phone size={18} />
            <input name="phone" type="tel" placeholder="Téléphone" value={form.phone} onChange={handleChange} required />
          </div>

          <div className="input-icon">
            <Lock size={18} />
            <input
              name="password"
              type={showPwd ? "text" : "password"}
              placeholder="Mot de passe"
              value={form.password}
              onChange={handleChange}
              minLength={mode === "register" ? 4 : undefined}
              required
            />
            <button type="button" className="eye-btn" onClick={() => setShowPwd(!showPwd)} title="Afficher le mot de passe">
              {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Patientez..." : mode === "login" ? "Se connecter" : "Créer mon compte"}
          </button>

          <p className="auth-foot">
            {mode === "login" ? "Pas encore de compte ?" : "Déjà inscrit ?"}{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); switchMode(mode === "login" ? "register" : "login"); }}>
              {mode === "login" ? "Inscrivez-vous" : "Connectez-vous"}
            </a>
          </p>
        </form>
      </main>
    </div>
  );
}