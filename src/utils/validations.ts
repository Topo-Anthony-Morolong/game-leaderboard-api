import { DATA_STORE, GAME_SCORING_RULES } from "../../data/mock-data";
import { GameType } from "../models/domainEntities";
import logger from "./logger";

interface validScore{
    score: number,playerId:string, gameId: string
}

export function isValidGameId(gameId:string){

  if (typeof gameId !== 'string' || gameId.trim() === '') {
    return false;
  }
  
  return DATA_STORE.games.has(gameId);
}
export function isValidPlayerId(playerId:string){
  
  if (typeof playerId !== 'string' || playerId.trim() === '') {
    return false;
  }
  
  return DATA_STORE.players.has(playerId);
}
export function isValidScore( validScore: validScore){
    
    if (typeof validScore.score !== 'number' || !Number.isFinite(validScore.score) || Number.isNaN(validScore.score)) {
        return false;
    }
   // Validate player exists and is active
  const player = DATA_STORE.players.get(validScore.playerId);
  if (!player || player.status !== 'active') {
    return false;
  }
  logger.debug(`player ${player.id} exist and is active`);
  // Validate game exists
  const game = DATA_STORE.games.get(validScore.gameId);
  if (!game) {
    return false;
  }
  logger.debug(`game ${game.id} exists`);
  // Check if player is participating in this game
  if (!game.players.includes(validScore.playerId)) {
    return false;
  }
  logger.debug(`player ${player.id} is active in game ${game.id}`);

  // Check if game is active (can't submit scores to completed games)
  if (game.status !== 'active') {
    return false;
  }
  logger.debug(`game ${game.id} is active!`);

  // Validate score against game-specific rules
  const rules = GAME_SCORING_RULES[game.type as GameType ]  ;
  if (!rules) {
    return false; // Unknown game type
  }
  logger.debug(`game is of type ${game.type} and has rules: `, rules);
    
  // Check decimal places
  if (!rules.allowDecimals && validScore.score % 2 !== 0) {
    return false;
  }else{
    logger.debug(`game ${game.id} rules allow's Decimal places`);
  }
  
  // Check range
  if (validScore.score < rules.min || validScore.score > rules.max) {
    logger.debug(`inside check range!`);
    logger.debug(`${validScore.score}`)
    return false;
  }
  logger.debug(`Score ${validScore.score} falls within range`)

  logger.debug(`score ${validScore.score} does not violate the rules`)
  
  return true;
}
export function isPlayerActiveInGame(playerId:string, gameId:string ){
   const player = DATA_STORE.players.get(playerId);
  const game = DATA_STORE.games.get(gameId);
  
  return player && 
         game && 
         player.status === 'active' && 
         game.status === 'active' && 
         game.players.includes(playerId);
}