import { activites } from '../data/activites.js';

export function calculerStatistiques() {
  const totalPlaces = activites.reduce((total, { places }) => total + places, 0);
  const placesRestantes = activites.reduce(
    (total, { places, inscrits }) => total + places - inscrits,
    0,
  );
  const totalInscrits = activites.reduce((total, { inscrits }) => total + inscrits, 0);
  const activitesCompletes = activites.filter(
    ({ places, inscrits }) => inscrits >= places,
  ).length;

  return {
    nombreActivites: activites.length,
    totalPlaces,
    placesRestantes,
    activitesCompletes,
    tauxRemplissage: Math.round((totalInscrits / totalPlaces) * 100),
  };
}

export function trouverActiviteALaUne() {
  return activites.reduce((vedette, activite) => (
    activite.inscrits > vedette.inscrits ? activite : vedette
  ), activites[0]);
}

export function calculerJoursRestants() {
  const maintenant = new Date();
  const aujourdHui = Date.UTC(
    maintenant.getFullYear(),
    maintenant.getMonth(),
    maintenant.getDate(),
  );
  const debutEvenement = Date.UTC(2027, 2, 18);
  return Math.max(0, Math.ceil((debutEvenement - aujourdHui) / 86_400_000));
}
