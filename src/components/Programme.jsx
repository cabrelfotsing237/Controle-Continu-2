import { activites } from '../data/activites.js';

const creneaux = ['08 h 30', '10 h 30', '14 h 00'];
const jours = [
  { numero: 1, date: 'Jeudi 18 mars' },
  { numero: 2, date: 'Vendredi 19 mars' },
];

export default function Programme() {
  return (
    <section className="program-section section-wrap" id="programme" aria-labelledby="program-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DEUX JOURS, SIX RENDEZ-VOUS</p>
          <h2 id="program-title">Le programme</h2>
        </div>
        <p>Des idées à partager, des compétences à découvrir et des rencontres à faire.</p>
      </div>
      <div className="table-scroll" role="region" aria-label="Programme des deux journées" tabIndex="0">
        <table className="program-table">
          <caption>Les activités des journées Tech ISTILE par jour et créneau horaire</caption>
          <thead>
            <tr>
              <th scope="col">HORAIRES</th>
              {jours.map(({ numero, date }) => (
                <th scope="col" key={numero}><span>JOUR 0{numero}</span>{date}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {creneaux.map((creneau) => (
              <tr key={creneau}>
                <th scope="row">{creneau}</th>
                {jours.map(({ numero }) => {
                  const activitesDuCreneau = activites.filter(
                    ({ jour, creneau: horaire }) => jour === numero && horaire === creneau,
                  );
                  return (
                    <td key={numero}>
                      {activitesDuCreneau.length > 0 ? (
                        <div className="slot-list">
                          {activitesDuCreneau.map(({ id, titre, type, salle }) => (
                            <article className="program-card" key={id}>
                              <span className="activity-type">{type}</span>
                              <h3>{titre}</h3>
                              <span className="activity-room">⌖ {salle}</span>
                            </article>
                          ))}
                        </div>
                      ) : <span className="empty-slot">Pause · temps libre</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
