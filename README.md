# FloraDesk

Application web de gestion d'inventaire pour pépinière / jardinerie, avec météo en temps réel et conseils d'entretien des plantes.

lien de repo:  https://github.com/Lhcenzetta/FloraDesk-GestiondeP-pini-re-M-t-oAgricole/
lien de presentation  :



##  Présentation

**FloraDesk** est un tableau de bord qui permet à un gestionnaire de pépinière de suivre son stock de plantes : ajouter, modifier, supprimer, rechercher et trier les références, tout en visualisant les indicateurs clés (nombre de références, quantité totale, valeur du stock).

Le tableau de bord intègre aussi un **module météo** (via l'API gratuite [Open-Meteo](https://open-meteo.com/)) qui affiche les conditions actuelles d'une ville marocaine et propose un **conseil d'entretien** adapté (arrosage, protection contre le froid, le vent ou la chaleur).

L'application est entièrement **front-end** (HTML, Tailwind CSS, JavaScript natif en modules ES6) 

---

##  Fonctionnalités:

###  Gestion de l'inventaire (CRUD)
- **Affichage dynamique** des plantes sous forme de cartes (image, nom commun, nom scientifique,   catégorie, exposition, arrosage, quantité, prix).
- **Ajout** d'une plante via une fenêtre modale avec validation du formulaire.
- **Modification** d'une plante (formulaire pré-rempli ; l'image existante est conservée si le champ image est laissé vide).
- **Suppression** avec fenêtre de **confirmation**.

- **Image par défaut** si l'URL de l'image est invalide ou absente.

###  Recherche, filtres et tri
- **Recherche** en temps réel par **nom commun** ou **nom scientifique**.
- **Filtre par catégorie** : Aromatique, Arbre fruitier, Plante d'intérieur, Plante ornementale, Succulente.
- **Tri** par nom (A→Z / Z→A), prix (croissant / décroissant) ou quantité (croissante / décroissante).
- Message « Aucune plante trouvée » lorsque aucun résultat ne correspond.

### Indicateurs clés (KPI)
Calculés en temps réel avec `reduce` et `filter` :
- **Nombre de références** en stock (quantité > 0)
- **Quantité totale** de plantes
- **Valeur totale du stock** (la somme de prix × quantité, en DH)

###  Alerte de stock
- Badge « Stock critique » affiché sur la carte lorsque la quantité est (≤ 5).

###  Météo et conseils
- Recherche de la météo par **ville** (géocodage limité au Maroc).
- Affichage de la **température**, de la **vitesse du vent** et des **précipitations**.
- **Conseil d'entretien dynamique** selon les conditions météo.
- **Mise en cache** dans `localStorage` et **rafraîchissement automatique toutes les 30 minutes**.
- Gestion de l'**état de chargement** et des **erreurs** (réseau, ville introuvable).

###  Persistance
- L'inventaire et la météo sont sauvegardés automatiquement dans le **`localStorage`** du navigateur.

