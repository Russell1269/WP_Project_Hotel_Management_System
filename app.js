const express = require("express");
const app = express();
const mysql = require("mysql2");
const path = require("path");
const methodOverride = require("method-override");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
const engine = require("ejs-mate");
app.engine("ejs", engine);
app.use(express.static(path.join(__dirname, "/public")));

// import mysql from "mysql2/promise";

const port = 8080;

const connection = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "54367bkasH@*",
  database: "maselion",
  port: 3306,
});

app.get("/listing", (req, res) => {
  let q = "SELECT * FROM listing";
  try {
    connection.query(q, (err, result) => {
      if (err) {
        throw err;
      }
      res.render("./REST/show.ejs", { result });
    });
  } catch (err) {
    res.send(err);
  }
});

//CREATE ROUTE
app.get("/listing/new", (req, res) => {
  res.render("./REST/new.ejs");
});

app.post("/listing", (req, res) => {
  let q = "SELECT id FROM listing ORDER BY id DESC LIMIT 1";
  connection.query(q, (err, result) => {
    if (err) {
      throw err;
    }
    let newId = result[0].id + 1;
    console.log(newId);

    let { title, description, image, price, location, country } =
      req.body.listing;

    const newListing = [
      [newId, title, description, image, price, location, country],
    ];

    let query =
      "INSERT INTO listing(id, title, description,image_url, price, location, country) VALUES ?";
    connection.query(query, [newListing], (err, result) => {
      if (err) {
        throw err;
      }
      console.log(result);
      res.redirect("/listing");
    });
  });
});

app.get("/listing/:id", (req, res) => {
  let { id } = req.params;
  let query = `select * from listing where id = ${id};`;
  try {
    connection.query(query, (err, result) => {
      if (err) {
        throw err;
      }
      res.render("./REST/info.ejs", { result });
    });
  } catch (err) {
    res.send(err);
  }
});

//EDIT AND UPDATE
app.get("/listing/:id/edit", (req, res) => {
  let { id } = req.params;
  let query = `select * from listing where id = ${id};`;
  try {
    connection.query(query, (err, editThing) => {
      if (err) {
        throw err;
      }
      // console.log({ editThing });

      res.render("./REST/edit.ejs", { editThing });
    });
  } catch (err) {
    res.render(err);
  }
});

app.put("/listing/:id", (req, res) => {
  let { id } = req.params;
  let { title, description, image_url, price, location, country } =
    req.body.listing;

  // console.log(title, description, image_url);

  let query = `UPDATE listing
    SET 
      title = ?,
      description = ?,
      image_url = ?,
      price = ?,
      location = ?,
      country = ?
    WHERE id = ?`;
  try {
    connection.query(
      query,
      [title, description, image_url, price, location, country, id],
      (err, result) => {
        if (err) {
          throw err;
        }
        res.redirect("/listing");
      }
    );
  } catch (err) {
    res.send(err);
  }
});

//DELETE
app.delete("/listing/:id", (req, res) => {
  let { id } = req.params;
  let query = `DELETE FROM listing WHERE id = ${id};`;

  try {
    connection.query(query, (err, result) => {
      if (err) {
        throw err;
      }
      // console.log("Deleted");
      res.redirect("/listing");
    });
  } catch (err) {
    res.send(err);
  }
});

app.get("/test", (req, res) => {
  res.send("Hello");
});

app.listen(port, () => {
  console.log("Success, App is listening on port:", port);
});
