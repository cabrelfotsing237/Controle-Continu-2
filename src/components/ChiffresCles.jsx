import { calculerStatistiques } from '../utils/statistiques.js';

export default function ChiffresCles() {
  const { nombreActivites, totalPlaces, placesRestantes, activitesCompletes, tauxRemplissage } = calculerStatistiques();
  const chiffres = [
    { valeur: nombreActivites, unite: 'activités', label: 'au programme' },
    { valeur: totalPlaces, unite: 'places', label: 'au total' },
    { valeur: placesRestantes, unite: 'places', label: 'encore disponibles' },
    { valeur: activitesCompletes, unite: 'activités', label: 'déjà complètes' },
    { valeur: `${tauxRemplissage}%`, unite: '', label: 'de remplissage' },
  ];

  return (
    <section className="stats-section" aria-labelledby="stats-title">
      <div className="section-wrap">
        <div className="section-heading stats-heading">
          <div>
            <p className="eyebrow">L’ÉVÉNEMENT EN BREF</p>
            <h2 id="stats-title">Ça se remplit vite.</h2>
          </div>
          <p>Les places sont limitées — choisissez vos rendez-vous dès maintenant.</p>
        </div>
        <div className="stats-grid">
          {chiffres.map(({ valeur, unite, label }, index) => (
            <article className="stat-card" key={label}>
              <span className="stat-index">0{index + 1}</span>
              <strong>{valeur}<small>{unite && ` ${unite}`}</small></strong>
              <span className="stat-label">{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
