# Ascenseur – Design Pattern State (Bibliothèque Centrale)

Ouvrir `index.html` dans un navigateur (aucune installation, aucun serveur).

```
ascenseur-state/
├── index.html            page + ordre de chargement des scripts
├── css/style.css         apparence (bâtiment, cabine, panneau)
├── assets/facade.svg     dessin de la façade (rotonde, ailes, tours vitrées)
└── js/
    ├── config.js         constantes (vitesse, charge limite)
    ├── main.js           démarrage
    ├── core/             LE PATTERN
    │   ├── Etat.js         interface commune (classe de base)
    │   ├── Ascenseur.js    contexte : garde l'état courant, délègue
    │   ├── registre.js     une instance par état
    │   └── envoyer.js      événement -> méthode de l'état courant
    ├── etats/            UNE CLASSE = UN ÉTAT
    │   ├── Immobile.js  Mouvement.js (Monte, Descend)  PortesOuvertes.js
    │   ├── PortesFermees.js  Surcharge.js  HorsService.js
    │   └── Incendie.js     ajouté en direct pendant la démo
    └── ui/               affichage seulement (pas de règles métier)
        console.js  matrice.js  chips.js  codeAffiche.js
        controles.js  son.js  incendie.js
```

Ordre d'explication conseillé : Etat.js -> un état simple (Surcharge.js) -> Ascenseur.js -> Incendie.js en direct.
