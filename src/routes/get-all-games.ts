import logger from "../utils/logger";
import { DATA_STORE } from "../../data/mock-data";
import { NextFunction, Response, Request } from "express";

export async function getAllGames(  request: Request,response: Response,next: NextFunction){

    try {
        logger.debug(`Calling getAllGAmes`);

        const games = Array.from(DATA_STORE.games.values());
        response.status(200).json(games);

    } catch (error) {

        logger.error(`Error calling getAllGames()..!`);
        return next(error);
    }
}