const express = require('express');
const { randomInt } = require('crypto');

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
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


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
app.get('/api/pokemons', (req, res) => {
    const type = req.query.type;
    if (type) {
        const result = pokemons.filter(p => p.type === type);
        res.json(result);
    } res.json(pokemons);
});
// Renvoie un pokemon aléatoire
app.get('/api/pokemons/aleatoire', (req, res) => {
    const index = randomInt(0, pokemons.length);
    res.json(pokemons[index]);
});
app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(400).json({ message: 'ID invalide' });
        return;
    }
    const pokemon = pokemons.find(p => p.id === id);

    if (!pokemon) {
        res.status(404).json({ message: 'Pokémon non trouvé' });
    } else {
        res.json(pokemon);
    }
});
// Renvoie la liste des dresseurs 
app.get('/api/dresseurs', (req, res) => {
    res.json(dresseurs);
});
app.get('/api/dresseurs/:id', (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(400).json({ message: 'ID invalide' });
        return;
    }
    const dresseur = dresseurs.find(d => d.id === id);
    if (!dresseur) {
        res.status(404).json({ message: 'Dresseur non trouvé' });
    } else {
        res.json(dresseur);
    }
});

// Middleware pour gérer les erreurs 404
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route introuvable' });
});



//Demmarage du serveur sur le port 3000
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});