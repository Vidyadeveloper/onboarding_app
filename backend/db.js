const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost", // MySQL server location
  user: "root", // your MySQL username
  password: "", // your MySQL password (leave blank if none)
  database: "onboarding_app", // your DB name
});

// const connection = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
// });
connection.connect((err) => {
  if (err) {
    console.error("❌ Error connecting to MySQL:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

module.exports = connection;
