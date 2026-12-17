import { calculerJoursRestants } from '../utils/statistiques.js';

export default function Hero() {
  const joursRestants = calculerJoursRestants();

  return (
    <section className="hero section-wrap" id="accueil" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> ÉDITION 2027 · ISTILE</p>
        <h1 id="hero-title">Le numérique<br /><span>se vit ensemble.</span></h1>
        <p className="hero-intro">
          Deux jours pour apprendre, créer et imaginer les technologies de demain avec la communauté ISTILE.
        </p>
        <div className="hero-meta">
          <span><span aria-hidden="true">◷</span> 18 &amp; 19 mars 2027</span>
          <span><span aria-hidden="true">⌖</span> Campus ISTILE, Amphi A</span>
        </div>
        <a className="button button-primary" href="#inscription">Réserver ma place <span aria-hidden="true">↗</span></a>
      </div>
      <div className="hero-aside" aria-label={`L'événement commence dans ${joursRestants} jours`}>
        <span className="aside-label">LE RENDEZ-VOUS APPROCHE</span>
        <strong className="countdown-number">{joursRestants}</strong>
        <span className="countdown-caption">jours avant le<br />18 mars 2027</span>
        <span className="aside-orbit orbit-one" aria-hidden="true" />
        <span className="aside-orbit orbit-two" aria-hidden="true" />
      </div>
      <span className="hero-index" aria-hidden="true">01 — 02</span>
    </section>
  );
}
