require("dotenv").config();
const express = require("express");
const cors = require("cors");

const sequelize = require("./models/index");
require("./models/user.model");
require("./models/task.model");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  console.log("SQLite bazasi tayyor ✅");
  app.listen(PORT, () => console.log(`Server ${PORT} portda ishlamoqda 🚀`));
}).catch((err) => console.error("Baza xatosi:", err));
