const liens = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#programme', label: 'Programme' },
  { href: '#activite-a-la-une', label: 'Activité à la une' },
  { href: '#inscription', label: 'Inscription' },
];

export default function Menu() {
  return (
    <nav className="main-nav" aria-label="Navigation principale">
      {liens.map(({ href, label }) => (
        <a href={href} key={href}>{label}</a>
      ))}
    </nav>
  );
}
