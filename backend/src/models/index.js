const { Sequelize } = require("sequelize");

// Render PostgreSQL yoki local SQLite
const isProduction = process.env.DATABASE_URL;

let sequelize;

if (isProduction) {
  // Render da PostgreSQL
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    protocol: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
  });
} else {
  // Local da SQLite (development)
  const path = require("path");
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: path.join(__dirname, "../../database.sqlite"),
    logging: false,
  });
}

module.exports = sequelize;
