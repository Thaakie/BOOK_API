const express = require("express");
const routes = require("./routes");

const app = express();
const port = 9000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("WISH I COULD MAKE A BETTER API THAN THIS");
});

app.use(routes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
