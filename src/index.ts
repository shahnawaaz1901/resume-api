import "./config/dotenv.ts";
import server from "./server.ts";

const { PORT } = process.env;

server.listen(PORT || 3000, (e?: Error) => {
  console.log(`Server is running on port ${PORT || 3000}`);
});
