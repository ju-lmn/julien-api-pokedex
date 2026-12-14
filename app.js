const express = require('express');
const { randomInt } = require('crypto');
const morgan = require('morgan');
/*
CRUD = Create, Read, Update, Delete
*/

const app = express(); //appel de la foction express pour créer une instance express
const port = 3000;
const pokemons = [
    {id: 1, nom : 'Bulbizarre', type: 'Plante/Poison'},
    {id: 4, nom : 'Salamèche', type: 'Feu'},
    {id: 7, nom : 'Carapuce', type: 'Eau'},
    {id: 10, nom : 'Chenipan', type: 'Insecte'},
    {id: 25, nom : 'Pikachu', type: 'Electrique'},
    {id: 37, nom: 'goupix', type: 'Feu'},
]

const dresseurs = [
    { id: 1, nom: 'Sacha', ville: 'bourg-palette' },
    { id: 2, nom: 'Ondine', ville: 'azuria' },
    { id: 3, nom: 'Pierre', ville: 'argenta' },
    { id: 4, nom: 'Régis', ville: 'bourg-palette' }
]
//Middleware pour afficher chaque requête dans le terminal
app.use(morgan('dev'));
app.use(express.json()); // Middleware pour parser le corps des requêtes en JSON

const verifierID = (req, res, next) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(400).json({ message: 'ID invalide' });
    }
    req.id = id;
    next();
};

//definit les routes GET '/'
app.get('/', (req, res) => {
  res.send('Bienvenue sur mon API');
});
app.get('/api/version', (req, res) => {
  res.send('Version 1.0.0');
});
app.get('/api/status', (req, res) => {
  res.send('API opérationnelle');
});

// Renvoie la liste des pokemons
app.get('/api/pokemons', (req, res) => {
    const type = req.query.type;
    if (type) {
        const result = pokemons.filter(p => p.type === type);
        res.json(result);
    } res.json(pokemons);
});

// route de test : affiche les données pokemons envoyés par le client
app.post('/api/pokemons', (req, res) => {
    res.json(req.body);
});

//ajouter un pokemons
app.post('/api/pokemons/ajouter', (req, res) => {
    const nom  = req.body.nom;  
    const type = req.body.type;
    
    if (!nom || !type) {
        return res.status(400).json({ message: 'Nom et type sont requis' });
    }

    let idMax = 0;
    for (const pokemon of pokemons) {
        if (pokemon.id > idMax) {
            idMax = pokemon.id;
        }
    }
    const id = idMax + 1;
    const nouveauPokemon = { id: id, nom: nom, type: type };
    pokemons.push(nouveauPokemon);
    res.status(201).json(nouveauPokemon);
});

// Renvoie un pokemon aléatoire
app.get('/api/pokemons/aleatoire', (req, res) => {
    const index = randomInt(0, pokemons.length);
    res.json(pokemons[index]);
});
// Renvoie un pokemon par son ID
app.get('/api/pokemons/:id', verifierID, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id);

    if (!pokemon) {
        res.status(404).json({ message: 'Pokémon non trouvé' });
    } else {
        res.json(pokemon);
    }
});

//Modifier un pokemon 
app.put('/api/pokemons/:id', verifierID, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id);
    if (!pokemon) {
        return res.status(404).json({ message: 'Pokémon non trouvé' });
    }

    const nom = req.body.nom;
    const type = req.body.type;

    if (nom || type) {
        res.status(400).json({ message: 'Nom et type sont requis' });

    }
    pokemon.nom = nom;
    pokemon.type = type;
    res.json(pokemon);

});

// Renvoie la liste des dresseurs 
app.get('/api/dresseurs', (req, res) => {
    res.json(dresseurs);
});

// route de test : affiche les données dresseurs envoyés par le client
app.post('/api/dresseurs', (req, res) => {
    res.json(req.body);
});

//ajouter un dresseur
app.post('/api/dresseurs/ajouter', (req, res) => {
    const nom  = req.body.nom;  
    const ville = req.body.ville;

    if (!nom || !ville) {
        return res.status(400).json({ message: 'Nom et ville sont requis' });
    }

    let idMax = 0;
    for (const dresseur of dresseurs) {
        if (dresseur.id > idMax) {
            idMax = dresseur.id;
        }
    }
    const id = idMax + 1;
    const nouveauDresseur = { id: id, nom: nom, ville: ville };
    dresseurs.push(nouveauDresseur);
    res.status(201).json(nouveauDresseur);
});
 
// Renvoie un dresseur par son ID
app.get('/api/dresseurs/:id', verifierID, (req, res) => {
   
    const dresseur = dresseurs.find(d => d.id === req.id);
    if (!dresseur) {
        res.status(404).json({ message: 'Dresseur non trouvé' });
    } else {
        res.json(dresseur);
    }
});

// route test : provocation erreur
app.get('/api/test-erreur', (req, res) => {
    throw new Error('Erreur volontaire de test');
});

// Middleware pour gérer les erreurs 404
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route introuvable' });
});

//gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Erreur interne du serveur' });
});


//Demmarage du serveur sur le port 3000
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});