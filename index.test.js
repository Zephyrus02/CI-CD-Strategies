const request = require("supertest");
const app = require("./index");

describe("GET /", () => {
  it("should respond with a JSON message", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      message: "Hello from Node.js Express server running in Docker!",
    });
  });
});
