import { Game } from "../models/domainEntities"
import { NextFunction, Response, Request } from "express";
import logger from "../utils/logger";
import { generateId } from "../utils/utils";
import { DATA_STORE } from "../../data/mock-data";

export async function createGame(request: Request, response: Response, next: NextFunction) {

    try{
        logger.debug(`calling createGame()..!`);
            const { type, players } = request.body;

            if (!type || !players || !Array.isArray(players) || players.length === 0) {
                return response.status(400).json({ error: 'Invalid game configuration' });
            }
        const newGame: Game = {

            id: generateId(type), 
            type: type,
            players: players,
            status: 'active'
        };
        DATA_STORE.games.set(newGame.id,newGame)
        return response.status(201).json(newGame)

    }catch(error){
        logger.error(`error calling createGame()..!`)
        next(error);
    }
    
}