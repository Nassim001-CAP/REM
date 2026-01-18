# 🎯 Skills Manager

Une application web interactive et créative pour gérer et suivre vos compétences professionnelles avec 10 niveaux de maîtrise.

## ✨ Caractéristiques

- 📊 **Tableau interactif** - Visualisez toutes vos compétences dans un tableau élégant
- 🎚️ **10 niveaux de maîtrise** - De niveau 1 (Fondamental) à niveau 10 (Expert)
- 🎨 **Design moderne** - Interface créative avec dégradés et animations fluides
- ➕ **Ajouter des compétences** - Ajoutez facilement de nouvelles compétences
- ✏️ **Éditer et modifier** - Modifiez le nom et le niveau de chaque compétence
- 🗑️ **Supprimer** - Supprimez les compétences dont vous n'avez plus besoin
- 🎯 **Filtrer par niveau** - Affichez les compétences filtrées par niveau
- 📈 **Statistiques** - Visualisez le nombre total, le niveau moyen et le niveau maximum
- 💾 **Sauvegarde locale** - Vos données sont sauvegardées automatiquement dans le navigateur
- 🔄 **Réinitialiser** - Rechargez les données depuis le fichier Excel d'origine

## 🚀 Démarrage rapide

### Installation
1. Clonez ce repository
   ```bash
   git clone https://github.com/caplexe/skills-manager.git
   cd skills-manager
   ```

2. Ouvrez `index.html` dans votre navigateur préféré
   - Double-cliquez sur le fichier
   - Ou ouvrez-le via votre serveur local

### Utilisation
1. Les 55 compétences depuis l'Excel sont automatiquement chargées
2. Filtrez par niveau avec les boutons en haut
3. Cliquez sur ✏️ pour éditer une compétence
4. Cliquez sur 🗑️ pour supprimer une compétence
5. Utilisez le formulaire "Ajouter une compétence" pour en ajouter de nouvelles
6. Vos modifications sont automatiquement sauvegardées

## 🎨 Technologie

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec gradients, animations et flexbox
- **Vanilla JavaScript** - Pas de dépendances externes
- **LocalStorage** - Persistance des données côté client

## 📁 Structure des fichiers

```
skills-manager/
├── index.html                 # Fichier HTML principal
├── style.css                  # Feuille de styles
├── script.js                  # Logique JavaScript
├── README.md                  # Ce fichier
└── Nassim-Halouane-ELOG26...xlsx  # Données Excel d'origine
```

## 🎯 Fonctionnalités avancées

### Filtrage
- Affichez toutes les compétences ou filtrez par niveau spécifique (1-10)
- Les filtres mettent à jour dynamiquement le tableau

### Gestion des compétences
- **Ajouter** : Saisissez le nom et le niveau, puis cliquez sur "Ajouter"
- **Éditer** : Cliquez sur le bouton ✏️ pour modifier le nom et le niveau
- **Supprimer** : Cliquez sur le bouton 🗑️ pour supprimer définitivement

### Statistiques
- **Compétences totales** : Nombre total de compétences enregistrées
- **Niveau moyen** : Moyenne arithmétique de tous les niveaux
- **Niveau maximum** : Le plus haut niveau parmi vos compétences

### Données
- Les données sont sauvegardées automatiquement dans LocalStorage
- Cliquez sur "Réinitialiser" pour recharger les 55 compétences du fichier Excel

## 🎨 Personnalisation

### Couleurs et thèmes
Les couleurs sont définies dans le fichier `:root` de `style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #10b981;
    /* ... */
}
```

### Ajouter des compétences
Modifiez l'array `competencesExcel` dans `script.js` pour ajouter des compétences par défaut.

## 📝 Licence

Ce projet est fourni à des fins éducatives.

## 👤 Auteur

Nassim Halouane

## 🔗 Liens utiles

- [Voir la démo](#) - Ouvrez `index.html` dans votre navigateur
- [Contribuer](#) - Les contributions sont bienvenues!

---

**Créé avec ❤️ en 2026**
