//Core Modules
const path = require('path');

//Extarnal Modules
const express = require('express');
const bodyParser = require('body-parser');

//Internal Modules
const rootPath = require('./utils/pathUtil');
const home = require(path.join(rootPath, 'routes/home'));

const app = express();

app.use(bodyParser.urlencoded());
app.use(express.static('public'));
app.use('/', home);

app.use((req, res) => {
  res.status(404).render(path.join(rootPath, 'views', '404.ejs'));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});