const express = require('express');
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

//definit la route GET '/'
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
    res.json(pokemons);
});
app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id);
    const pokemon = pokemons.find(p => p.id === id);
    res.json(pokemon);
});
//Demmarage du serveur sur le port 3000
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});