# Atlas Excellence — Site vitrine (qualité & conformité hôtelière)

Site vitrine statique trilingue (français, anglais, arabe RTL) pour un cabinet de conseil en
qualité et conformité hôtelière au Maroc. Aucune base de données, aucun compte utilisateur,
aucun espace d'administration : tout le contenu est éditable dans des fichiers locaux.

## Structure

```
src/
├── routes/                  → une page = un fichier
│   ├── index.jsx            → /            (français, langue par défaut)
│   ├── about.jsx            → /about
│   ├── services.index.jsx   → /services
│   ├── services.*.jsx       → /services/visite-mystere, /rapport-conformite, /plan-action,
│   │                          /montee-en-competence, /accompagnement, /formation
│   ├── loi-80-14.jsx        → /loi-80-14
│   ├── methodologie.jsx     → /methodologie
│   ├── contact.jsx          → /contact
│   ├── en/…                 → mêmes pages en anglais (/en, /en/about, …)
│   ├── ar/…                 → mêmes pages en arabe  (/ar, /ar/about, …)
│   ├── sitemap[.]xml.js     → /sitemap.xml (généré)
│   └── robots[.]txt.js      → /robots.txt  (généré)
├── pages/                   → pages complètes (composants partagés par les 3 langues)
├── components/
│   ├── site/                → en-tête, pied de page, héros de page, cartes, bandeau CTA
│   ├── home/                → sections de la page d'accueil
│   ├── loi/                 → comparatif audit interne / inspection officielle, sources
│   ├── contact/             → formulaire de contact
│   └── ui/                  → primitives d'interface
├── content/
│   ├── config.js            → nom, e-mail, téléphone, WhatsApp, adresse, carte, endpoint formulaire
│   ├── fr.js / en.js / ar.js→ TOUT le texte du site, page par page, par langue
│   └── images.js            → photos et textes alternatifs
├── lib/                     → SEO, i18n, utilitaires
└── index.css                → palette SFORHET (vert #426D50, bleu #0863B9, or #FFB323,
                               fond clair #F4F6F5, texte #333B40) et typographies
```

## Modifier le contenu

1. **Coordonnées et marque** : `src/content/config.js` (toutes les valeurs marquées
   `(placeholder)` sont à remplacer : nom du cabinet, e-mail, téléphone, WhatsApp, adresse,
   URL du site, endpoint de formulaire).
2. **Textes** : `src/content/fr.js`, `src/content/en.js`, `src/content/ar.js`. Les trois
   fichiers ont exactement la même structure : modifier une clé dans les trois langues.
3. **Photos** : remplacer les URL dans `src/content/images.js` (et les textes alternatifs).
4. **Couleurs et typographies** : `src/index.css` (variables `--background`, `--foreground`,
   `--accent`, `--font-heading`, `--font-body`).

## Formulaire de contact

Le site est statique, donc le formulaire n'enregistre rien :

- par défaut, il ouvre le logiciel de messagerie du visiteur avec le message prérempli
  (aucune donnée stockée) ;
- pour recevoir les demandes par un service externe, renseigner `contact.formEndpoint`
  dans `src/content/config.js` (ex. endpoint Formspree). Le formulaire y est alors envoyé en POST.

Le bouton WhatsApp et la carte Google Maps (adresse `contact.mapQuery`) sont également
configurables dans ce fichier.

## Développement local

```bash
npm install
npm run dev      # serveur de développement
npm run build    # vérification de compilation
```

## Mise en ligne

Le site se publie depuis l'éditeur de l'application (bouton **Publier**). Les pages sont
générées côté serveur puis mises en cache : aucune fonction serveur personnalisée n'est
nécessaire, hormis `sitemap.xml` et `robots.txt`, qui sont générés à partir de
`config.brand.siteUrl`. Mettre à jour cette URL avant publication pour que le plan de site
et les balises Open Graph pointent vers le bon domaine.

## SEO

Chaque page dispose de son titre, de sa description, des balises Open Graph/Twitter et d'un
contenu sémantique (h1 unique, listes, liens internes). Les pages existent dans les trois
langues avec leurs propres URL, et `/sitemap.xml` liste les 36 adresses.

## Mentions

Les informations relatives à la loi 80-14 et à ses textes d'application sont données à titre
pédagogique. Elles ne constituent pas un avis juridique et ne remplacent ni les textes
officiels ni les décisions des autorités compétentes. Les témoignages sont des emplacements
à remplacer par de vrais retours clients.
