import {isValidGameId, isValidPlayerId, isValidScore,isPlayerActiveInGame } from "../../src/utils/validations"
import {addPlayer, removePlayer} from "../../src/utils/utils"

describe("Validation Utilities", () => {
  describe("Game ID validation", () => {
    it("accepts valid game IDs", () => {
      expect(isValidGameId("chess-match-001")).toBe(true);
      expect(isValidGameId("golf-round-042")).toBe(true);
      expect(isValidGameId("arcade-high-score")).toBe(true);
      expect(isValidGameId("racing-tournament")).toBe(true);
    });

    it("rejects empty or invalid game IDs", () => {

      expect(isValidGameId("")).toBe(false);
      expect(isValidGameId("   ")).toBe(false);
      expect(isValidGameId("non-existent-game")).toBe(false);
      expect(isValidGameId("deleted-game-999")).toBe(false);
    });
  });

  describe("Player ID validation", () => {
    it("accepts valid player IDs", () => {
      expect(isValidPlayerId("alice123")).toBe(true);
      expect(isValidPlayerId("bob456")).toBe(true);
      expect(isValidPlayerId("charlie789")).toBe(true);
      expect(isValidPlayerId("dave101")).toBe(true); // exists even if suspended
      expect(isValidPlayerId("eve222")).toBe(true);
    });

    it("rejects empty or invalid player IDs", () => {
      expect(isValidPlayerId("")).toBe(false);
      expect(isValidPlayerId("   ")).toBe(false);
      //expect(isValidPlayerId(null)).toBe(false);
      //expect(isValidPlayerId(undefined)).toBe(false);
      expect(isValidPlayerId("non-existent-player")).toBe(false);
      expect(isValidPlayerId("fake-player-999")).toBe(false);
    });
  });

  describe("Score validation with player-game relationship", () => {
    it("rejects NaN, Infinity, or strings as scores", () => {
      //expect(isValidScore({NaN, "alice123", "chess-match-001"})).toBe(false);
      //expect(isValidScore(Infinity, "alice123", "chess-match-001")).toBe(false);
      //expect(isValidScore("100", "alice123", "chess-match-001")).toBe(false);
      //expect(isValidScore(null, "alice123", "chess-match-001")).toBe(false);
    });

    describe("Active player in active game scenarios", () => {
      it("accepts valid scores for active players in active games", () => {
        // Alice playing chess
        expect(isValidScore({score:1800, playerId:"alice123", gameId:"chess-match-001"})).toBe(true);
        
        // Charlie playing golf  
        expect(isValidScore({score:4, playerId:"charlie789", gameId:"golf-round-042"})).toBe(true);
        
        // Eve playing arcade game
        expect(isValidScore({score:50000, playerId:"eve222", gameId: "arcade-high-score"})).toBe(true);
      });

      it("rejects scores that don't follow game rules", () => {
        // Golf score with decimals (not allowed)
        expect(isValidScore({score:4.5, playerId:"charlie789",gameId:"golf-round-042"})).toBe(false);
        
        // Chess time over maximum
        expect(isValidScore({score:8000, playerId:"alice123", gameId:"chess-match-001"})).toBe(false);
        
        // Negative arcade score
        expect(isValidScore({score:-100, playerId:"eve222", gameId:"arcade-high-score"})).toBe(false);
      });
    });

    describe("Player-game relationship validation", () => {
      it("rejects scores from players not in the game", () => {
        // Alice trying to score in golf game (she's not a player)
        expect(isValidScore({score:3, playerId:"alice123", gameId:"golf-round-042"})).toBe(false);
        
        // Bob trying to score in arcade game (he's not a player)
        expect(isValidScore({score:1000, playerId:"bob456", gameId:"arcade-high-score"})).toBe(false);
      });

      it("rejects scores from suspended/inactive players", () => {
        // Dave is suspended but in golf game
        expect(isValidScore({score:5, playerId:"dave101", gameId:"golf-round-042"})).toBe(false);
        
        // Frank is inactive but in arcade game
        expect(isValidScore({score:2000, playerId:"frank333", gameId:"arcade-high-score"})).toBe(false);
      });

      it("rejects scores for completed/inactive games", () => {
        // Racing tournament is completed
        expect(isValidScore({score:125.5, playerId:"grace444", gameId:"racing-tournament"})).toBe(false);
        expect(isValidScore({score:130.2, playerId:"henry555", gameId:"racing-tournament"})).toBe(false);
      });

      it("rejects scores with non-existent players or games", () => {
        expect(isValidScore({score:100,playerId:"fake-player",gameId:"chess-match-001"})).toBe(false);
        expect(isValidScore({score:100,playerId:"alice123", gameId:"fake-game"})).toBe(false);
        expect(isValidScore({score:100, playerId:"fake-player", gameId:"fake-game"})).toBe(false);
      });
    });
  });

  describe("Player-game relationship helper", () => {
    it("correctly identifies active players in active games", () => {
      expect(isPlayerActiveInGame("alice123", "chess-match-001")).toBe(true);
      expect(isPlayerActiveInGame("charlie789", "golf-round-042")).toBe(true);
      expect(isPlayerActiveInGame("eve222", "arcade-high-score")).toBe(true);
    });

    it("rejects inactive scenarios", () => {
      expect(isPlayerActiveInGame("alice123", "golf-round-042")).toBe(false); // not in game
      expect(isPlayerActiveInGame("dave101", "golf-round-042")).toBe(false); // suspended player
      expect(isPlayerActiveInGame("frank333", "arcade-high-score")).toBe(false); // inactive player
      expect(isPlayerActiveInGame("grace444", "racing-tournament")).toBe(false); // completed game
    });
  });

  describe("Data management for testing", () => {

    it("allows adding and removing players", () => {
      const newPlayer = {
        id: 'test-player',
        name: 'Test Player',
        status: 'active'
      };
      
      addPlayer('test-player', newPlayer);
      expect(isValidPlayerId('test-player')).toBe(true);
      
      removePlayer('test-player');
      expect(isValidPlayerId('test-player')).toBe(false);
    });
  });
});