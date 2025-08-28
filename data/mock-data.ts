import { GameType, GameScoringRule } from "../src/models/domainEntities";
export const DATA_STORE = {
  games: new Map([
    ['chess-match-001', { 
      id: 'chess-match-001', 
      type: 'chess',
      status: 'active',
      players: ['alice123', 'bob456']
    }],
    ['golf-round-042', { 
      id: 'golf-round-042', 
      type: 'golf',
      status: 'active',
      players: ['charlie789', 'dave101']
    }],
    ['arcade-high-score', { 
      id: 'arcade-high-score', 
      type: 'arcade-shooter',
      status: 'active',
      players: ['eve222', 'frank333', 'alice123']
    }],
    ['racing-tournament', { 
      id: 'racing-tournament', 
      type: 'racing',
      status: 'completed',
      players: ['grace444', 'henry555']
    }]
  ]),
  
  players: new Map([
    ['alice123', { id: 'alice123', name: 'Alice', status: 'active' }],
    ['bob456', { id: 'bob456', name: 'Bob', status: 'active' }],
    ['charlie789', { id: 'charlie789', name: 'Charlie', status: 'active' }],
    ['dave101', { id: 'dave101', name: 'Dave', status: 'suspended' }],
    ['eve222', { id: 'eve222', name: 'Eve', status: 'active' }],
    ['frank333', { id: 'frank333', name: 'Frank', status: 'inactive' }],
    ['grace444', { id: 'grace444', name: 'Grace', status: 'active' }],
    ['henry555', { id: 'henry555', name: 'Henry', status: 'active' }]
  ])
};


export const GAME_SCORING_RULES: Record<GameType, GameScoringRule> = {
  chess: { type: 'chess', min: 0, max: 3000, allowDecimals: false },
  golf: { type: 'golf', min: 0, max: 100, allowDecimals: false },
  'arcade-shooter': { type: 'arcade-shooter', min: 0, max: 99999, allowDecimals: false },
  racing: { type: 'racing', min: 0, max: 300, allowDecimals: true }
};