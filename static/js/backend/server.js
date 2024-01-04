const server = {
  initialize() {
    const express = require("express");
    const bodyParser = require("body-parser");
    const router = require("./routes/recipeRoutes");
    const cors = require('cors');
    const app = express();
    const PORT = 3000;

    app.use(cors());
    app.use(bodyParser.json());
    app.use('/api', router);

    app.listen(PORT, () => {
      console.log(`Server listening to localhost:${PORT}.`);
    });
  }
};

(() => {
  server.initialize();
})();

module.exports = server;