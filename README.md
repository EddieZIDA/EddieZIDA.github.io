# Portfolio · Eddie Zida

**Site one-page bilingue présentant mes projets IA et data en études de cas**

[![Site en ligne](https://img.shields.io/badge/Site-en%20ligne-2ea44f)](https://eddiezida.github.io)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white)
![Langues](https://img.shields.io/badge/Langues-FR%20%2F%20EN-blue)

Portfolio personnel de **Wend Kouni Eddie Eliel Zida**, élève-ingénieur Big Data & IA à l'ISGA Rabat.
AI & Data Engineer : systèmes LLM, machine learning et plateformes de données.

**Site en ligne :** [eddiezida.github.io](https://eddiezida.github.io)

## Contenu

- Expérience : stages IA chez Hakili Lab et 3LM Solutions, enquête terrain
- 11 projets en blocs compacts (nom et chiffre clé) : un clic ouvre une fenêtre avec l'étude de cas complète (problème, solution, résultat), et des flèches pour passer d'un projet à l'autre
- Deux dashboards Power BI avec visionneuse des pages et rapport PDF
- Compétences, formation et certifications
- Formulaire de contact (Formspree, avec champ anti-spam)
- Site bilingue français / anglais

## Projets présentés

| Projet | Type | Liens |
|---|---|---|
| Chat'Maths Burkina Faso | LLM, RAG, EdTech (binôme, stage Hakili Lab) | [Démo](https://amira.hakililab.com/) · code privé |
| Griot | LLM, RAG, agent d'actualité | [Code](https://github.com/EddieZIDA/griot) |
| AeroRisk | Classification, sécurité aérienne (PFA 2026, binôme) | [Code](https://github.com/EddieZIDA/aviation-risk-predictor) |
| Correction de copies de maths par LLM | LLM, RAG, EdTech (binôme, stage Hakili Lab) | Code privé |
| Indice de stress urbain | Régression, Smart City | [Démo](https://smartcitytraffic-stressindex-prediction.streamlit.app/) · [Code](https://github.com/EddieZIDA/SmartCityTraffic-StressIndex-Prediction) |
| Prédiction de churn bancaire | Classification, banque | [Démo](https://churn-prediction-mz.streamlit.app/) · [Code](https://github.com/EddieZIDA/churn-prediction) |
| Kaggle House Prices | Régression, compétition Kaggle | [Code](https://github.com/EddieZIDA/KaggleCompetition_home-price-prediction) |
| Site web Hakili Lab | Site web, CI/CD (stage Hakili Lab) | [Site](https://www.hakililab.com) · code privé |
| Gestion de stock pour buvette | Application métier, Streamlit | Code privé |
| Dashboard Commercial | Power BI, ventes (projet Scolaire) | [Rapport PDF](dashboards/dashboard-commercial.pdf) |
| Dashboard RH Analytics | Power BI, ressources humaines (projet Scolaire) | [Rapport PDF](dashboards/dashboard-rh.pdf) |

## Dashboards Power BI

Deux rapports de 3 pages réalisés sous Power BI Desktop, avec navigation par boutons et filtres. Sur le site, ils sont dans la catégorie **BI & Dashboards** : un clic sur la capture ouvre les pages en grand, et le bouton « Voir le dashboard » ouvre le PDF.

### Dashboard Commercial

Pilotage des performances commerciales d'une enseigne de mode et d'accessoires sur 2021 et 2022.

- **Page Ventes** : chiffre d'affaires, profit, marge et nombre de ventes, par mois, jour, catégorie et produit
- **Page Quantités** : produit phare et produit en retrait, ventes par catégorie, type de vente, mode de paiement et année
- **Filtres** : année, mois, type de vente, mode de paiement, catégorie, marque
- **Chiffres clés** : 398 K de chiffre d'affaires, 64 K de profit, marge de 16,14 %, 527 ventes et 4 290 articles vendus

![Page Ventes du dashboard Commercial](dashboards/commercial-2.jpg)

### Dashboard RH Analytics

Vue d'ensemble des effectifs d'une entreprise de 499 salariés.

- **Page Visuels RH** : effectifs par région, service, poste, tranche d'âge et type de contrat
- **Page KPI** : composition démographique, expérience moyenne par genre, part des femmes ingénieures, répartition par site
- **Filtres** : service, région, situation familiale, type de contrat, statut cadre
- **Chiffres clés** : 53,5 % d'hommes et 46,5 % de femmes, âge moyen de 46,5 ans, 79 % de CDI, 4,21 % de femmes ingénieures

![Page Visuels RH du dashboard RH Analytics](dashboards/rh-2.jpg)

## Stack

HTML, CSS et JavaScript, sans framework ni étape de build.

```
.
├── index.html    # page unique (FR + EN)
├── style.css     # styles et animations
├── script.js     # langue, menu mobile, filtres, fenêtre de détail des projets, visionneuse des dashboards, formulaire, retour en haut
├── icons/        # logos des outils (Devicon)
├── eddie1.jpg    # photo
├── og-image.jpg  # aperçu 1200 x 630 lors d'un partage (LinkedIn, WhatsApp...)
├── 404.html      # page d'erreur personnalisée
├── robots.txt    # consignes pour les moteurs de recherche
├── sitemap.xml   # plan du site
├── dashboards/   # dashboards Power BI
│   ├── dashboard-commercial.pdf   # rapport complet
│   ├── dashboard-rh.pdf           # rapport complet
│   └── *.jpg                      # captures des 3 pages de chaque rapport
├── cv-eddie-zida-fr.pdf   # CV en français
└── cv-eddie-zida-en.pdf   # CV en anglais
```

## Qualité

- Accessibilité : contrastes AA, étiquettes de formulaire, lien d'évitement, focus clavier visible, icônes décoratives masquées aux lecteurs d'écran
- Référencement : balises Open Graph et Twitter, lien canonique, données structurées schema.org (Person)
- Contenu visible même sans JavaScript, animations désactivées si l'utilisateur réduit les mouvements

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension **Live Server** de VS Code.

## Déploiement

Hébergé sur **GitHub Pages** : chaque `git push` sur `main` met le site à jour automatiquement.

## Crédits

Logos des outils : [Devicon](https://devicon.dev) (licence MIT). Icônes : [Font Awesome](https://fontawesome.com).

## Contact

[zidaeddie@gmail.com](mailto:zidaeddie@gmail.com) · [LinkedIn](https://www.linkedin.com/in/wend-kouni-eddie-eliel-zida-501815260/) · [GitHub](https://github.com/EddieZIDA)
