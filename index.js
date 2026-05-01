const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const cookieParser = require("cookie-parser");
const registerRoutes = require("./routes/index");

dotenv.config();
// console.log("ENV CHECK:", process.env.MONGO_URI);

const app = express();
connectDB();

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use((req, res, next) => {
  console.log(`${req.method}   ${req.url}`);
  next();
});

app.get("/api/health", (req, res) => {
  res.json({
    message: "health ok!",
    time: new Date(),
  });
});

registerRoutes(app);

app.listen(PORT, () => {
  console.log(`server started at port ${PORT}`);
});

app.use(errorHandler);
