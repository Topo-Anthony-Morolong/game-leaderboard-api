import request from "supertest";
import { app } from "../../src/server";

describe("Game Routes", () => {
  
  describe("GET /games", () => {  
  it("should return all games", async () => {
    return request(app)
      .get("/games")
      .expect('Content-Type', /json/)
      .expect(200)
      .then((res) => {
       
        expect(Array.isArray(res.body)).toBe(true);
      });
});

  it("creates/starts a game with valid config", async() =>{
    
    const res = await request(app)
    .post("/games")
    .send({ type: "poker", players: ["alice123", "bob456"] });
 
    expect(res.status).toBe(201);
    expect(res.body.players.length).toBeGreaterThan(0);
    expect(res.body.status).toBe('active');
    expect(res.body.type).toBe('poker');
    expect(res.body.id).toBeDefined();
  });
  it.todo("retrives a game based on ID");
  

  })

});