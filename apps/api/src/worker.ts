import { httpServerHandler } from "cloudflare:node";
import { app } from "./app";

// The port is only a key that links the Express server to the handler; nothing listens on a socket.
const PORT = 8787;

app.listen(PORT);

export default httpServerHandler({ port: PORT });
