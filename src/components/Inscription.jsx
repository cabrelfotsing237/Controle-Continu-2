import { useState } from 'react';
import { activites } from '../data/activites.js';

export default function Inscription() {
  const [confirmation, setConfirmation] = useState('');

  function traiterInscription(event) {
    event.preventDefault();
    const donnees = new FormData(event.currentTarget);
    const activiteChoisie = activites.find(({ id }) => id === Number(donnees.get('activite')));

    setConfirmation(`Merci ${donnees.get('nom')} ! Votre demande de pré-réservation pour « ${activiteChoisie.titre} » est prise en compte.`);
  }

  return (
    <section className="registration-section section-wrap" id="inscription" aria-labelledby="registration-title">
      <div className="registration-copy">
        <p className="eyebrow">ON GARDE UNE PLACE ?</p>
        <h2 id="registration-title">À vous de jouer.</h2>
        <p>Choisissez une activité et rejoignez-nous sur le campus ISTILE.</p>
        <span className="registration-note">Formulaire de démonstration · aucune donnée n’est envoyée</span>
      </div>
      <form className="registration-form" onSubmit={traiterInscription}>
        <div className="form-field">
          <label htmlFor="nom">Nom complet</label>
          <input id="nom" name="nom" type="text" placeholder="Votre nom" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" name="email" type="email" placeholder="vous@exemple.com" autoComplete="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="activite">Activité souhaitée</label>
          <select id="activite" name="activite" defaultValue="" required>
            <option value="" disabled>Choisir une activité</option>
            {activites.map(({ id, titre, places, inscrits }) => (
              <option key={id} value={id} disabled={places <= inscrits}>
                {`${titre}${places <= inscrits ? ' — complet' : ''}`}
              </option>
            ))}
          </select>
        </div>
        <button className="button button-primary form-submit" type="submit">Pré-réserver ma place <span aria-hidden="true">↗</span></button>
        {confirmation && <p className="form-confirmation" role="status">{confirmation}</p>}
      </form>
    </section>
  );
}
