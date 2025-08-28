import {Player} from "../models/domainEntities"
import {DATA_STORE} from "../../data/mock-data"
import { GameType } from "../models/domainEntities";

export function isInteger(input:string){
    return input?.match(/^\d+$/) ?? false;
}

export function addPlayer(playerId: string, playerData: Player) {
  return DATA_STORE.players.set(playerId, playerData);
}

export function removePlayer(playerId:string) {
  return DATA_STORE.players.delete(playerId);
}

export function generateId(gameType: GameType) {
 let counter = 1;
 let id;
 
 do {
   const paddedCounter = counter.toString().padStart(3, '0');
   id = `${gameType}-match-${paddedCounter}`;
   counter++;
 } while (DATA_STORE.games.has(id));
 
 return id;
}