import Menu from './Menu.jsx';

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="Journées Tech ISTILE, accueil">
        <span className="brand-mark" aria-hidden="true">T</span>
        <span>Journées <strong>Tech ISTILE</strong></span>
      </a>
      <Menu />
    </header>
  );
}
