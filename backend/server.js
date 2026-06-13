const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "mysql",
    user: "root",
    password: "root123",
    database: "employeesdb"
});

// Database connection
db.connect((err) => {
    if (err) {
        console.error("Database connection failed:");
        console.error(err);
        process.exit(1);
    }

    console.log("MySQL Connected Successfully");
});

// Get employees
app.get("/employees", (req, res) => {
    db.query("SELECT * FROM employees", (err, result) => {
      if (err) {
          console.error(err);
          return res.status(500).send("Database Error");
      }

      res.json(result);
  });
});

// Add employee
app.post("/employees", (req, res) => {
    const { name, role } = req.body;

    db.query(
      "INSERT INTO employees(name, role) VALUES (?, ?)",
      [name, role],
      (err, result) => {
          if (err) {
              console.error(err);
              return res.status(500).send("Database Error");
          }

          res.send("Employee Added Successfully");
      }
  );
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});