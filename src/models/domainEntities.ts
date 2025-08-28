import { NextFunction, Response, Request } from "express";

export interface Player{
    id: string,
    name: string
    status: string
}
export type GameType = 'chess' | 'golf' | 'arcade-shooter' | 'racing';

export interface GameScoringRule {
  type: string;
  min: number;
  max: number;
  allowDecimals: boolean;
}

export interface Game{
  id: string,
  type: GameType,
  status: string,
  players: string[] 
}

export interface ExpressParams{
  request: Request,
  response: Response,
  next: NextFunction
}