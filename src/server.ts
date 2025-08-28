import * as dotenv from "dotenv";

const result = dotenv.config();

if (result.error) {
  console.error(
    `Error loading .env file:, ${result.error} ..... Aborting server startup.`
  );
  process.exit(1);
}

import express = require("express");
import { root } from "./routes/root";
import { getAllGames } from "./routes/get-all-games";
import { isInteger } from "./utils/utils";
import logger from "./utils/logger";
import bodyParser = require('body-parser');
import { createGame } from "./routes/start-a-game";

const app = express();

function setupExpress() {

  app.use(bodyParser.json());

  app.route("/").get(root);
  app.route("/games").get(getAllGames);
  
  app.route("/games").post(createGame);

}

function startServer() {
  let port: number;
  const portArg = process.env.PORT || process.argv[2];

  if (isInteger(portArg)) {
    port = parseInt(portArg);
  } else {
    port = 9000;
  }

  app.listen(port, () => {
    logger.info(
      `HTTP Rest Api Server is now running at http:localhost:${port}`
    );
  });
}

setupExpress();
startServer();

export {app};
