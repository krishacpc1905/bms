import app from "./app";
import { config } from "./config/config";
import  connectDB  from "./config/db";
// Start the server and listen on port 9000
const startServer = async () => {
  const port = config.port;
  await connectDB();
//first connect to the database and then start the server
  app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  });
};
// Call the startServer function to initiate the server
startServer();