require('dotenv').config(); // Charger les variables d'environnement depuis le fichier .env
const express = require('express');
const morgan = require('morgan');
const { chargerPokemon, chargerDresseur } = require('./middlewares/charger');
const routerPokemons = require('./routes/pokemons');
const routerDresseurs = require('./routes/dresseurs');


/*
CRUD = Create, Read, Update, Delete
*/
const app = express(); //appel de la foction express pour créer une instance express
const port = 3000;
//Middleware pour afficher chaque requête dans le terminal
app.use(morgan('dev'));
app.use(express.json()); // Middleware pour parser le corps des requêtes en JSON
app.use("/api/pokemons", routerPokemons); // Utilisation du routeur pour les routes des pokémons
app.use("/api/dresseurs", routerDresseurs); // Utilisation du routeur pour les routes des dresseurs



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