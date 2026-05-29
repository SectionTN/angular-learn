# Angular Learn 🅰️

Plateforme web statique, interactive et en français pour **apprendre Angular et réviser l'examen**.
Conçue à partir du cours MDW22 (ISET) — composants, routing, formulaires, pipes, services et CRUD.

> 🌐 **Site en ligne :** https://sectiontn.github.io/angular-learn/

## ✨ Contenu

- **6 chapitres** pédagogiques (style humanisé : analogies, explications ligne par ligne, erreurs fréquentes, astuces examen)
- **4 simulateurs interactifs** : Routing SPA · Validation de formulaires · Pipe Playground · CRUD/json-server
- **79 QCM** avec score, timer, mode examen blanc, correction détaillée et analyse des points faibles
- **15 exercices** (facile → type examen) avec solutions détaillées
- **7 mini-projets** Angular expliqués (todo, gestion étudiants, dashboard, CRUD, blog, e-commerce…)
- **Fiches de révision** + fiche « Dernière heure avant l'examen »

## 🛠️ Technique

100 % statique : **HTML + CSS + JavaScript vanilla**, aucun backend.
Dark/light mode, responsive, recherche globale (`Ctrl+K`), progression et notes sauvegardées en `localStorage`.
Coloration du code via [Prism.js](https://prismjs.com/) (CDN).

## 🚀 Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## 📁 Structure

```
index.html            Tableau de bord + page d'accueil
css/                  Design system (theme + composants)
js/                   app · data (QCM) · quiz · simulators
chapters/             Les 6 chapitres
qcm/                  Interface QCM
exercices/            Exercices + solutions
revision/             Fiches + mini-projets
```

---

Fait avec ❤️ pour les étudiants. Contenu reformulé à des fins pédagogiques.
