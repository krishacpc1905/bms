import app from "./app";
// Start the server and listen on port 9000
const startServer = async () => {
  const port = 9000;

  app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  });
};
// Call the startServer function to initiate the server
startServer();