# Journées Tech ISTILE

Page événementielle responsive pour les journées Tech ISTILE des 18 et 19 mars 2027.

**Auteur : Fotsing Kengni Cabrel Herman**

## Lancer le projet

Depuis le dossier `journees-tech-Fotsing-Cabrel` :

```bash
npm install
npm run dev
```

Pour vérifier la version de production :

```bash
npm run build
npm run preview
```

## Arbre des composants

```text
src/
├── App.jsx
├── main.jsx
├── styles.css
├── components/
│   ├── Header.jsx
│   │   └── Menu.jsx
│   ├── Hero.jsx
│   ├── ChiffresCles.jsx
│   ├── Programme.jsx
│   ├── ActiviteALaUne.jsx
│   ├── Inscription.jsx
│   ├── InfosPratiques.jsx
│   └── Footer.jsx
├── data/
│   └── activites.js
└── utils/
    └── statistiques.js
```

`App` assemble les sections de la page. `Header` contient `Menu`. Les composants importent directement les données ou fonctions dont ils ont besoin. Les statistiques utilisent `filter`, `reduce`, la déstructuration et les gabarits de chaîne sans modifier le tableau source.

## Erreurs corrigées dans le composant InfosPratiques

Le composant fourni a été réécrit dans `src/components/InfosPratiques.jsx` :

1. `infos_pratiques` ne respecte pas la convention de nommage React : renommé `InfosPratiques` en PascalCase.
2. Le `return` contenait plusieurs éléments frères : ils sont regroupés dans une section JSX unique.
3. L'attribut HTML `class` n'est pas valide en JSX : remplacé par `className` pour le paragraphe du lieu.
4. La valeur de `src` était mal formée : remplacée par `src="/favicon.svg"`; l'image décorative a aussi un attribut `alt` vide.
5. L'attribut HTML `for` doit être écrit `htmlFor` en JSX : le label est associé à l'identifiant `question`.
6. `type="test"` n'est pas un type de champ valide : remplacé par `type="text"`.
7. Les balises `img` et `input` sont auto-fermantes en JSX : leur syntaxe a été corrigée.

La coquille `Coférence` de l'annexe a également été normalisée en `Conférence` dans les données.

## Fonctionnalités

- Navigation par ancres vers les quatre zones demandées.
- Compte à rebours calculé en JavaScript à partir de la date courante.
- Indicateurs calculés à partir des activités de l'annexe : 6 activités, 385 places, 54 places restantes, 2 activités complètes et 86 % de remplissage.
- Activité à la une choisie par le nombre d'inscrits : « L'IA dans nos métiers » (120 inscrits, complet).
- Tableau HTML avec deux jours et trois créneaux par jour. Le créneau de 14 h du premier jour accueille les deux activités indiquées dans l'annexe.
- Formulaire de démonstration sans envoi ni traitement de données.
- Mise en page mobile-first, avec adaptations pour téléphone et grand écran.
