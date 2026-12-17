import { trouverActiviteALaUne } from '../utils/statistiques.js';

export default function ActiviteALaUne() {
  const activite = trouverActiviteALaUne();
  const placesRestantes = activite.places - activite.inscrits;
  const statut = placesRestantes === 0
    ? 'Complet'
    : `${placesRestantes} places disponibles`;

  return (
    <section className="featured-section" id="activite-a-la-une" aria-labelledby="featured-title">
      <div className="featured-inner section-wrap">
        <div className="featured-copy">
          <p className="eyebrow">L’ACTIVITÉ À LA UNE</p>
          <span className="featured-tag">LA PLUS PRISÉE</span>
          <h2 id="featured-title">{activite.titre}</h2>
          <p>Le rendez-vous qui rassemble le plus de participantes et participants cette année.</p>
          <div className="featured-details">
            <span>{activite.type}</span>
            <span>Jour {activite.jour} · {activite.creneau}</span>
            <span>{activite.salle}</span>
          </div>
        </div>
        <div className="featured-capacity">
          <span className="capacity-label">ÉTAT DES INSCRIPTIONS</span>
          <strong className={placesRestantes === 0 ? 'capacity-status is-full' : 'capacity-status'}>
            {statut}
          </strong>
          <div className="capacity-track" aria-label={`${activite.inscrits} places inscrites sur ${activite.places}`}>
            <span style={{ width: `${(activite.inscrits / activite.places) * 100}%` }} />
          </div>
          <span className="capacity-numbers">{activite.inscrits} / {activite.places} inscrits</span>
        </div>
      </div>
    </section>
  );
}
