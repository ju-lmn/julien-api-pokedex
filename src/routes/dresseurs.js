const express = require('express');
const router = express.Router();
const { dresseurs } = require('../data/dresseurs');
const { verifierID } = require('../middlewares/verifierId');
const { chargerDresseur } = require('../middlewares/charger');

// Renvoie la liste des dresseurs 
router.get('/', (req, res) => {
    res.json(dresseurs);
});

// route de test : affiche les données dresseurs envoyés par le client
router.post('/', (req, res) => {
    res.json(req.body);
});
    
//ajouter un dresseur
router.post('/ajouter', (req, res) => {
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
router.get('/:id', verifierID, chargerDresseur, (req, res) => {
   
    const dresseur = dresseurs.find(d => d.id === req.id);
    if (!dresseur) {
        res.status(404).json({ message: 'Dresseur non trouvé' });
    } else {
        res.json(dresseur);
    }
});


module.exports = router;