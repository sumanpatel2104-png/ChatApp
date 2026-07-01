const express = require("express");
const http = require("http");
const cors = require("cors");
const sequelize = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const { Server } = require("socket.io");
const { initSocket } = require("./sockets/chatsocket");

const model = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", userRoutes);

const server = http.createServer(app);

initSocket(server);

const PORT = 4000;

async function connectdb() {
  try {
    await sequelize.authenticate();
    console.log("DB connected");

    await sequelize.sync({ alter: false });
    console.log("Tables created");

    server.listen(4000, () => {
      console.log("Server running on", PORT);
    });

  } catch (error) {
    console.error("DB error:", error);
  }
}

connectdb();