const server = {
  initialize() {
    require('dotenv').config();
    const express = require("express");
    const bodyParser = require("body-parser");
    const router = require("./routes/recipeRoutes");
    const cors = require("cors");
    const app = express();

    app.use(cors());
    app.use(bodyParser.json());
    app.use('/api', router);

    app.listen(process.env.API_URL, () => {
      console.log(`Server listening to :${process.env.API_URL}.`);
    });
  }
};

(() => {
  server.initialize();
})();