const express = require('express');
const app = express(); //appel de la foction express pour créer une instance express
const port = 3000;

//definit la route GET '/'
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});
//Demmarage du serveur sur le port 3000
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});