export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <a className="footer-brand" href="#accueil">Journées <strong>Tech ISTILE</strong></a>
        <p>© {new Date().getFullYear()} Journées Tech ISTILE · Tous droits réservés</p>
        <a href="mailto:contact@istile.cm">Nous contacter <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
