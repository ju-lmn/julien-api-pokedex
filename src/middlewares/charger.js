const pokemons = require('../data/pokemons').pokemons;
const dresseurs = require('../data/dresseurs').dresseurs;

//cherche le un pokemon par son ID
const chargerPokemon = (req, res, next) => {
    const pokemon = pokemons.find(p => p.id === req.id);
    if (!pokemon) {
        return res.status(404).json({ message: 'Pokémon non trouvé' });
    }
    req.pokemon = pokemon;
    next();
};

//cherche le dresseur par son ID
const chargerDresseur = (req, res, next) => {
    const dresseur = dresseurs.find(d => d.id === req.id);
    if (!dresseur) {
        return res.status(404).json({ message: 'Dresseur non trouvé' });
    }
    req.dresseur = dresseur;
    next();
};

module.exports = { chargerPokemon, chargerDresseur };