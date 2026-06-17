import app, { type Request, type Response } from "express";

const server = app();

server.get("/", (req: Request, res: Response) => {
  return res.send({ success: true, message: "Welcome to Resume API" });
});
export default server;
