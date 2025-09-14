
const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cookieParser("mySecretKey"));

app.get("/set-cookie", (_, res) => {
  res.cookie("sid", "12345", { signed: true, httpOnly: true, maxAge: 60 * 60 * 1000 }); // 1 hour
  res.send("Signed cookie 'sid' set!");
});

app.get("/read-cookie", (req, res) => {
  const sid = req.signedCookies.sid;
  if (sid) {
    res.send(`Signed cookie 'sid' value: ${sid}`);
  } else {
    res.send("No signed cookie 'sid' found");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
