const express = require('express');
const router = express.Router();
const { randomInt } = require('crypto');
const { pokemons } = require('../data/pokemons');
const { verifierID } = require('../middlewares/verifierId');
const { chargerPokemon } = require('../middlewares/charger');
const db = require('../config/database');


// Renvoie la liste des pokemons
router.get('/', async (req, res) => {
    const type = req.query.type;
    if (type) {
        const result = pokemons.filter(p => p.type === type);
        res.json(result);
    }
    const pokemons = await db.execute('SELECT * FROM pokemons');
    res.json(pokemons);
});

// route de test : affiche les données pokemons envoyés par le client
router.post('/', (req, res) => {
    res.json(req.body);
});

//ajouter un pokemons
router.post('/ajouter', (req, res) => {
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
router.get('/aleatoire', (req, res) => {
    const index = randomInt(0, pokemons.length);
    res.json(pokemons[index]);
});
// Renvoie un pokemon par son ID
router.get('/:id', verifierID, chargerPokemon, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id);

    if (!pokemon) {
        res.status(404).json({ message: 'Pokémon non trouvé' });
    } else {
        res.json(pokemon);
    }
});

//Modifier un pokemon 
router.put('/:id', verifierID, (req, res) => {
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

//Supprimer un pokemon
router.delete('/:id', verifierID, (req, res) => {
    const index = pokemons.findIndex(p => p.id === req.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Pokémon non trouvé' });
    }

    const pokemonSupprime = pokemons.splice(index, 1);
    res.json(pokemonSupprime[0]);
});



module.exports = router;
