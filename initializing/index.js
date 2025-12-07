const mysql = require("mysql2");
const { values } = require("./data.js");

async function initDB() {
  const connection = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "54367bkasH@*",
    database: "maselion",
    port: 3306,
  });
  const sql =
    "INSERT INTO listing(id, title, description, price, location, country) VALUES ?";
  const q = "DELETE FROM listing";

  connection.query(q);
  connection.query(sql, [values]);
  console.log("Successfull");

  connection.end();
}

initDB().catch((err) => {
  console.error(err);
});
