# 📋 Guide d'utilisation - TodoFlow

Bienvenue sur **TodoFlow**, votre application moderne de gestion de tâches. Ce guide explique toutes les actions que vous pouvez réaliser pour organiser votre quotidien en toute fluidité.

---

## 🚀 Démarrer l'application

Si vous venez d'ouvrir le projet, lancez le serveur local depuis votre terminal :
```bash
npm run dev
```
Puis ouvrez le lien dans votre navigateur (généralement `http://localhost:5173`).

---

## 💡 Toutes les Actions Possibles

### 1. Ajouter une tâche (Créer / Create)
* **Ajout rapide** : Tapez simplement le titre dans la barre du haut "Ajouter une tâche..." et appuyez sur la touche **Entrée** (ou cliquez sur le bouton `+` à droite).
* **Ajout détaillé** : Cliquez sur le champ de saisie pour déployer les options avancées :
  * **Description** : Pour ajouter des notes ou des détails supplémentaires.
  * **Priorité** : Définissez l'importance (Basse, Moyenne ou Haute) avec des couleurs dédiées.
  * **Date d'échéance** : Planifiez une date limite (l'application vous indiquera si elle est dépassée en rouge).
  * **Catégorie** : Classez vos tâches (ex: *Travail*, *Perso*, *Courses*).

### 2. Valider et terminer une tâche
* Cliquez sur le **bouton radio circulaire** à gauche de la tâche.
* La tâche sera barrée et s'estompera élégamment.
* **Effet de progression** : La jauge circulaire en haut de l'écran se met à jour instantanément pour vous montrer votre taux de réussite.

### 3. Modifier une tâche (Mettre à jour / Update)
* Cliquez sur l'icône de **crayon** ✏️ située à droite de la tâche.
* Une fenêtre modale (pop-up) moderne s'ouvre pour vous permettre de modifier tous ses aspects (titre, description, date, priorité, etc.).
* Cliquez sur **Enregistrer** pour appliquer les modifications.

### 4. Supprimer une tâche et "Annuler" la suppression (Supprimer / Delete & Undo)
* Cliquez sur l'icône de **poubelle** 🗑️ rouge à droite d'une tâche.
* **Oups, une erreur ?** Un message apparaît en bas à droite de l'écran pendant 5 secondes. Cliquez sur **Annuler** pour restaurer immédiatement la tâche supprimée avec toutes ses informations intactes.

### 5. Rechercher, Filtrer et Trier
Le panneau de filtres central vous permet de naviguer facilement dans vos tâches :
* **Recherche** : Tapez un mot-clé dans la barre "Rechercher une tâche..." pour filtrer les titres et descriptions.
* **Filtres de statut** : Affichez au choix **Toutes**, seulement celles **En cours** ou uniquement les tâches **Terminées**.
* **Filtre par priorité** : Affichez uniquement les tâches de niveau Bas, Moyen ou Haut.
* **Filtre par catégorie** : Un menu déroulant dynamique apparaît dès que vous ajoutez une catégorie à une tâche, vous permettant de filtrer par thématique (ex: voir uniquement les tâches "Travail").
* **Tri intelligent** : Triez vos tâches par :
  * *Plus récentes / Plus anciennes* (par date d'ajout).
  * *Échéance proche* (pour traiter les urgences en premier).
  * *Priorité haute* (pour afficher en haut les tâches critiques).

### 6. Basculer entre Mode Clair et Mode Sombre
* Cliquez sur l'icône de **Lune 🌙 / Soleil ☀️** tout en haut à droite.
* L'interface s'adaptera instantanément à l'éclairage de votre choix avec des dégradés et flous d'arrière-plan très esthétiques.

### 7. Sauvegarde automatique
* Vous n'avez pas besoin de sauvegarder manuellement ! L'application enregistre tout en temps réel dans le **stockage local (localStorage)** de votre navigateur. Si vous fermez l'onglet ou actualisez la page, vos données resteront parfaitement intactes.
