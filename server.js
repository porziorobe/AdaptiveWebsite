const path = require("path");
const express = require("express");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 3000;
const dist = path.join(__dirname, "client", "dist");

app.disable("x-powered-by");
app.use(compression());
app.use(express.static(dist, { index: false }));

app.get("*", (req, res) => {
  res.sendFile(path.join(dist, "index.html"));
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${PORT}`);
});
